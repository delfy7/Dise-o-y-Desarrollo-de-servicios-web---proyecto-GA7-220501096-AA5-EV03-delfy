const db = require('./db');

db.serialize(() => {
  db.run("INSERT INTO usuarios (nombre, correo) VALUES (?, ?)", ['Ana', 'ana@example.com']);
  db.run("INSERT INTO usuarios (nombre, correo) VALUES (?, ?)", ['Luis', 'luis@example.com']);
  db.run("INSERT INTO productos (nombre, precio) VALUES (?, ?)", ['Cuaderno', 4500]);
  db.run("INSERT INTO productos (nombre, precio) VALUES (?, ?)", ['Lapicero', 1200]);
});

console.log("Datos de prueba insertados.");
db.close();