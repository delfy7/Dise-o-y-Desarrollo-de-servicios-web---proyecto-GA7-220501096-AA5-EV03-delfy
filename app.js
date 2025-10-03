const express = require('express');
const app = express();
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const usuariosRoutes = require('./routes/usuarios');
const productosRoutes = require('./routes/productos');

app.use(express.json());

// Swagger config
const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Proyecto Formativo',
      version: '1.0.0',
      description: 'API REST para gestión de usuarios y productos (Evidencia).'
    },
    servers: [
      { url: 'http://localhost:3000', description: 'Servidor local' }
    ]
  },
  apis: ['./routes/*.js']
};
const openapiSpecification = swaggerJsdoc(options);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapiSpecification));

// Rutas
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/productos', productosRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
  console.log(`Documentación Swagger: http://localhost:${PORT}/api-docs`);
});