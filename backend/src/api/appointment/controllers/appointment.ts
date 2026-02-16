// backend/src/api/appointment/controllers/appointment.ts

import { factories } from "@strapi/strapi";

export default factories.createCoreController("api::appointment.appointment", ({ strapi }) => ({

  /**
   * Crear nueva cita
   * POST /appointments/me
   */
  async create(ctx) {
    const user = ctx.state.user;

    if (!user) return ctx.unauthorized("No autenticado");
    const bodyData = ctx.request.body.data || {};
    const pet = await strapi.documents("api::pet.pet").findOne({
      documentId: bodyData.pet,
      populate: { idUser: true }
    });

    if (!pet) {
      return ctx.notFound("Mascota no encontrada");
    }

    if (pet.idUser?.id !== user.id) {
      return ctx.forbidden("Esta mascota no te pertenece");
    }

    // 2️⃣ Crear la cita con estado "pending"
    const appointment = await strapi.entityService.create("api::appointment.appointment", {
      data: {
        date: bodyData.date,
        reason: bodyData.reason,
        state: "pending", // Siempre pending al crear
        pet: bodyData.pet,
        user: user.id,
      },
      populate: {
        pet: { populate: "photo" },
        user: true,
      }
    });

    return this.transformResponse(appointment);
  },

  /**
   * Obtener todas las citas del usuario actual
   * GET /appointments/me
   */
  async findMe(ctx) {
    const user = ctx.state.user;
    if (!user) return ctx.unauthorized("No autenticado");

    const appointments = await strapi.entityService.findMany("api::appointment.appointment", {
      filters: {
        user: {
          id: user.id
        }
      },
      populate: {
        pet: { populate: "photo" },
        user: true,
      },
      sort: { date: "desc" }
    });

    return this.transformResponse(appointments);
  },

  /**
   * Obtener una cita específica del usuario
   * GET /appointments/me/:id
   */
  async findOneMe(ctx) {
    const user = ctx.state.user;
    if (!user) return ctx.unauthorized("No autenticado");

    const { id: documentId } = ctx.params;

    const appointment = await strapi.documents("api::appointment.appointment").findOne({
      documentId,
      populate: {
        pet: { populate: "photo" },
        user: true,
      },
    });

    if (!appointment) {
      return ctx.notFound("Cita no encontrada");
    }

    if (appointment.user?.id !== user.id) {
      return ctx.forbidden("Esta cita no te pertenece");
    }

    return this.transformResponse(appointment);
  },

  /**
   * Cancelar una cita (solo si está "pending")
   * PUT /appointments/me/:id/cancel
   */
  async cancelMe(ctx) {
    const user = ctx.state.user;

    if (!user) return ctx.unauthorized("No autenticado");
    const { id: documentId } = ctx.params;

    const appointment = await strapi.documents("api::appointment.appointment").findOne({
      documentId,
      populate: {
        user: true,
        pet: true,
      }
    });

    if (!appointment) {
      return ctx.notFound("Cita no encontrada");
    }

    // 2️⃣ Verificar que la cita pertenece al usuario
    if (appointment.user?.id !== user.id) {
      return ctx.forbidden("Esta cita no te pertenece");
    }

    // 3️⃣ Verificar que está en estado "pending"
    if (appointment.state !== "pending") {
      return ctx.badRequest("Solo puedes cancelar citas pendientes");
    }

    // 4️⃣ Actualizar estado a "cancelled"
    const updated = await strapi.documents("api::appointment.appointment").update({
      documentId,
      data: { state: "cancelled" },
      populate: {
        pet: { populate: "photo" },
        user: true,
      }
    });

    return this.transformResponse(updated);
  },

  /**
   * Actualizar una cita
   * PUT /appointments/me/:id
   */
  async updateMe(ctx) {
    const user = ctx.state.user;
    if (!user) return ctx.unauthorized("No autenticado");

    const { id: documentId } = ctx.params;

    const appointment = await strapi.documents("api::appointment.appointment").findOne({
      documentId,
      populate: {
        user: true,
      }
    });

    if (!appointment) {
      return ctx.notFound("Cita no encontrada");
    }

    if (appointment.user?.id !== user.id) {
      return ctx.forbidden("Esta cita no te pertenece");
    }

    const bodyData = ctx.request.body.data || {};

    const updated = await strapi.documents("api::appointment.appointment").update({
      documentId,
      data: bodyData,
      populate: {
        pet: { populate: "photo" },
        user: true,
      }
    });

    return this.transformResponse(updated);
  },
}));