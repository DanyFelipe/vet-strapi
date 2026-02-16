export default {
    routes: [
        {
            method: "GET",
            path: "/appointments/me",
            handler: "api::appointment.appointment.findMe",
            config: {
                auth: {},
            },
        },
        {
            method: "GET",
            path: "/appointments/me/:id",
            handler: "api::appointment.appointment.findOneMe",
            config: {
                auth: {},
            },
        },
        {
            method: "POST",
            path: "/appointments/me",
            handler: "api::appointment.appointment.create",
            config: {
                auth: {},
            },
        },
        {
            method: "PUT",
            path: "/appointments/me/:id/cancel",
            handler: "api::appointment.appointment.cancelMe",
            config: {
                auth: {},
            },
        },
        {
            method: "PUT",
            path: "/appointments/me/:id",
            handler: "api::appointment.appointment.updateMe",
            config: {
                auth: {},
            },
        },
    ],
};
