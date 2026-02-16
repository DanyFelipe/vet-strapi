export default ({ env }) => ({
  upload: {
    config: {
      security: {
        // Tipos de archivos permitidos
        allowedTypes: ["image/*"],
        // Tamaño máximo en bytes (por ejemplo 5MB)
        sizeLimit: 5 * 1024 * 1024,
      },
    },
  },
});