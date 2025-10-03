const express = require('express');
const router = express.Router();
const usuariosController = require('../controllers/usuariosController');

/**
 * @openapi
 * tags:
 *   - name: Usuarios
 *     description: Gestión de usuarios
 */

/**
 * @openapi
 * /api/usuarios/:
 *   get:
 *     summary: Lista todos los usuarios
 *     tags: [Usuarios]
 */
router.get('/', usuariosController.listarUsuarios);

/**
 * @openapi
 * /api/usuarios/{id}:
 *   get:
 *     summary: Obtener usuario por id
 *     tags: [Usuarios]
 */
router.get('/:id', usuariosController.obtenerUsuario);

/**
 * @openapi
 * /api/usuarios/registro:
 *   post:
 *     summary: Registrar nuevo usuario
 *     tags: [Usuarios]
 */
router.post('/registro', usuariosController.registrarUsuario);

/**
 * @openapi
 * /api/usuarios/{id}:
 *   put:
 *     summary: Actualizar usuario
 *     tags: [Usuarios]
 */
router.put('/:id', usuariosController.actualizarUsuario);

/**
 * @openapi
 * /api/usuarios/{id}:
 *   delete:
 *     summary: Eliminar usuario
 *     tags: [Usuarios]
 */
router.delete('/:id', usuariosController.eliminarUsuario);

module.exports = router;