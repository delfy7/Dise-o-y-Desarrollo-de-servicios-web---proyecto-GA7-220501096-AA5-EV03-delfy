const db = require('../db');

exports.registrarUsuario = (req, res) => {
  const { nombre, correo } = req.body;
  if (!nombre || !correo) {
    return res.status(400).json({ mensaje: 'Nombre y correo son obligatorios' });
  }
  const sql = 'INSERT INTO usuarios (nombre, correo) VALUES (?, ?)';
  db.run(sql, [nombre, correo], function (err) {
    if (err) {
      if (err.message.includes('UNIQUE')) {
        return res.status(400).json({ mensaje: 'Correo ya registrado' });
      }
      return res.status(500).json({ mensaje: 'Error al registrar usuario' });
    }
    res.status(201).json({ mensaje: 'Usuario registrado', id: this.lastID });
  });
};

exports.listarUsuarios = (req, res) => {
  db.all('SELECT id, nombre, correo FROM usuarios', [], (err, rows) => {
    if (err) return res.status(500).json({ mensaje: 'Error al obtener usuarios' });
    res.json(rows);
  });
};

exports.obtenerUsuario = (req, res) => {
  const id = req.params.id;
  db.get('SELECT id, nombre, correo FROM usuarios WHERE id = ?', [id], (err, row) => {
    if (err) return res.status(500).json({ mensaje: 'Error en la BD' });
    if (!row) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    res.json(row);
  });
};

exports.actualizarUsuario = (req, res) => {
  const id = req.params.id;
  const { nombre, correo } = req.body;
  if (!nombre && !correo) {
    return res.status(400).json({ mensaje: 'Al menos un campo para actualizar' });
  }
  const sql = 'UPDATE usuarios SET nombre = COALESCE(?, nombre), correo = COALESCE(?, correo) WHERE id = ?';
  db.run(sql, [nombre || null, correo || null, id], function (err) {
    if (err) {
      if (err.message.includes('UNIQUE')) {
        return res.status(400).json({ mensaje: 'Correo ya registrado' });
      }
      return res.status(500).json({ mensaje: 'Error al actualizar usuario' });
    }
    if (this.changes === 0) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    res.json({ mensaje: 'Usuario actualizado' });
  });
};

exports.eliminarUsuario = (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM usuarios WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ mensaje: 'Error al eliminar usuario' });
    if (this.changes === 0) return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    res.json({ mensaje: 'Usuario eliminado' });
  });
};