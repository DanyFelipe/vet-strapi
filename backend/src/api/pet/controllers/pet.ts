import { factories } from "@strapi/strapi";

export default factories.createCoreController("api::pet.pet", ({ strapi }) => ({
  async create(ctx) {
    console.log("🟡 CREATE PET HIT");

    const user = ctx.state.user;
    if (!user) return ctx.unauthorized("No autenticado");

    let bodyData: any = {};

    if (ctx.is("multipart")) {
      if (ctx.request.body.data) {
        bodyData = JSON.parse(ctx.request.body.data);
      }
    } else {
      bodyData = ctx.request.body.data || {};
    }

    // Crear la entidad con idUser y photo opcional
    const entity = await strapi.entityService.create("api::pet.pet", {
      data: {
        ...bodyData,
        idUser: user.id,
      },
      populate: { photo: true },
    });

    return this.transformResponse(entity);
  },

  async findMe(ctx) {
    const user = ctx.state.user;
    if (!user) return ctx.unauthorized("No autenticado");

    const pets = await strapi.entityService.findMany("api::pet.pet", {
      filters: {
        idUser: {
          id: user.id,
        },
      },
      populate: { photo: true },
    });

    return this.transformResponse(pets);
  },

  async deleteMe(ctx) {
    const user = ctx.state.user;
    if (!user) return ctx.unauthorized("No autenticado");

    const { id: documentId } = ctx.params;

    const pet = await strapi.documents("api::pet.pet").findOne({
      documentId,
      populate: {
        idUser: true,
        photo: true,
      },
    });

    if (!pet) {
      return ctx.notFound("Mascota no encontrada");
    }

    const ownerId = pet.idUser?.id;
    if (ownerId !== user.id) {
      return ctx.forbidden("No tienes permiso para eliminar esta mascota");
    }

    // 1️⃣ Verificar si tiene citas activas (pending o confirmed)
    const activeAppointments = await strapi.documents("api::appointment.appointment").findMany({
      filters: {
        pet: {
          documentId: documentId,
        },
        state: { $in: ["pending", "confirmed"] }
      },
    });

    if (activeAppointments.length > 0) {
      return ctx.badRequest(
        "No puedes eliminar una mascota con citas activas. Por favor, cancela las citas primero."
      );
    }

    // Si existe foto, borrarla primero
    if (pet.photo?.id) {
      try {
        await strapi.plugin("upload").service("upload").remove(pet.photo);
      } catch (error) {
        console.error("Error al eliminar foto:", error);
        // No bloquear si falla
      }
    }

    await strapi.documents("api::pet.pet").delete({
      documentId,
    });

    return { ok: true };
  },

  async updateMe(ctx) {
    console.log("🟡 UPDATE PET HIT");

    const user = ctx.state.user;
    if (!user) return ctx.unauthorized("No autenticado");
    const { id } = ctx.params;

    const pet = await strapi.documents("api::pet.pet").findOne({
      documentId: id,
      populate: {
        idUser: true,
        photo: true,
      },
    });

    if (!pet) {
      return ctx.notFound("Mascota no encontrada");
    }
    const ownerId = pet.idUser?.id;
    if (ownerId !== user.id) {
      return ctx.forbidden("No tienes permiso para editar esta mascota");
    }

    let bodyData: any = {};
    if (ctx.is("multipart")) {
      if (ctx.request.body.data) {
        bodyData = JSON.parse(ctx.request.body.data);
      }
    } else {
      bodyData = ctx.request.body.data || {};
    }

    if (bodyData.photo && pet.photo?.id) {
      console.log("🗑️ Eliminando foto anterior:", pet.photo.id);
      try {
        await strapi.plugin("upload").service("upload").remove(pet.photo);
      } catch (error) {
        console.error("Error al eliminar foto anterior:", error);
        // No bloqueamos la actualización si falla el borrado
      }
    }

    const updated = await strapi.documents("api::pet.pet").update({
      documentId: id,
      data: bodyData,
      populate: { photo: true },
    });

    return this.transformResponse(updated);
  },
}));
