const db = require('../db');

exports.crearProducto = (req, res) => {
  const { nombre, precio } = req.body;
  if (!nombre || precio === undefined) {
    return res.status(400).json({ mensaje: 'Nombre y precio son obligatorios' });
  }
  const sql = 'INSERT INTO productos (nombre, precio) VALUES (?, ?)';
  db.run(sql, [nombre, precio], function (err) {
    if (err) return res.status(500).json({ mensaje: 'Error al crear producto' });
    res.status(201).json({ mensaje: 'Producto creado', id: this.lastID });
  });
};

exports.listarProductos = (req, res) => {
  db.all('SELECT id, nombre, precio FROM productos', [], (err, rows) => {
    if (err) return res.status(500).json({ mensaje: 'Error al obtener productos' });
    res.json(rows);
  });
};

exports.obtenerProducto = (req, res) => {
  const id = req.params.id;
  db.get('SELECT id, nombre, precio FROM productos WHERE id = ?', [id], (err, row) => {
    if (err) return res.status(500).json({ mensaje: 'Error en la BD' });
    if (!row) return res.status(404).json({ mensaje: 'Producto no encontrado' });
    res.json(row);
  });
};

exports.actualizarProducto = (req, res) => {
  const id = req.params.id;
  const { nombre, precio } = req.body;
  if (nombre === undefined && precio === undefined) {
    return res.status(400).json({ mensaje: 'Al menos un campo para actualizar' });
  }
  const sql = 'UPDATE productos SET nombre = COALESCE(?, nombre), precio = COALESCE(?, precio) WHERE id = ?';
  db.run(sql, [nombre || null, precio || null, id], function (err) {
    if (err) return res.status(500).json({ mensaje: 'Error al actualizar producto' });
    if (this.changes === 0) return res.status(404).json({ mensaje: 'Producto no encontrado' });
    res.json({ mensaje: 'Producto actualizado' });
  });
};

exports.eliminarProducto = (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM productos WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ mensaje: 'Error al eliminar producto' });
    if (this.changes === 0) return res.status(404).json({ mensaje: 'Producto no encontrado' });
    res.json({ mensaje: 'Producto eliminado' });
  });
};