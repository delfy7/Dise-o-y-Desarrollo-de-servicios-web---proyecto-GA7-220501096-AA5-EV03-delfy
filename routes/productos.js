const express = require('express');
const router = express.Router();
const productosController = require('../controllers/productosController');

/**
 * @openapi
 * tags:
 *   - name: Productos
 *     description: Gestión de productos
 */

/**
 * @openapi
 * /api/productos/:
 *   get:
 *     summary: Lista productos
 *     tags: [Productos]
 */
router.get('/', productosController.listarProductos);

/**
 * @openapi
 * /api/productos/{id}:
 *   get:
 *     summary: Obtener producto por id
 *     tags: [Productos]
 */
router.get('/:id', productosController.obtenerProducto);

/**
 * @openapi
 * /api/productos/:
 *   post:
 *     summary: Crear producto
 *     tags: [Productos]
 */
router.post('/', productosController.crearProducto);

/**
 * @openapi
 * /api/productos/{id}:
 *   put:
 *     summary: Actualizar producto
 *     tags: [Productos]
 */
router.put('/:id', productosController.actualizarProducto);

/**
 * @openapi
 * /api/productos/{id}:
 *   delete:
 *     summary: Eliminar producto
 *     tags: [Productos]
 */
router.delete('/:id', productosController.eliminarProducto);

module.exports = router;