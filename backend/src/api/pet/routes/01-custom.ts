export default {
  routes: [
    {
      method: "GET",
      path: "/pets/me",
      handler: "api::pet.pet.findMe",
      config: {
        auth: {},
      },
    },
    {
      method: "DELETE",
      path: "/pets/:id",
      handler: "api::pet.pet.deleteMe",
      config: {
        auth: {},
      },
    },
    {
      method: "PUT",
      path: "/pets/me/:id",
      handler: "api::pet.pet.updateMe",
      config: {
        auth: {},
      }
    }
  ],
};
