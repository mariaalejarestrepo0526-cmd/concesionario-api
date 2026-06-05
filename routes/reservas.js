// routes/reservas.js  –  PostgreSQL
const express = require('express');
const router  = express.Router();
const pool    = require('../db/postgres');

// GET /reservas (con JOIN)
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT
        r.id_reserva,
        r.fecha_reserva,
        r.tipo_transaccion,
        c.id_cliente,
        c.nombre        AS cliente_nombre,
        c.email         AS cliente_email,
        c.telefono      AS cliente_telefono,
        c.ciudad        AS cliente_ciudad,
        v.id_vehiculo,
        v.marca         AS vehiculo_marca,
        v.modelo        AS vehiculo_modelo,
        v.ano           AS vehiculo_ano,
        v.precio        AS vehiculo_precio,
        v.color         AS vehiculo_color,
        v.kilometraje   AS vehiculo_kilometraje,
        v.estado        AS vehiculo_estado
      FROM reserva r
      INNER JOIN cliente  c ON r.id_cliente  = c.id_cliente
      INNER JOIN vehiculo v ON r.id_vehiculo = v.id_vehiculo
      ORDER BY r.id_reserva DESC
    `);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener reservas' });
  }
});

// POST /reservas
router.post('/', async (req, res) => {
  const { fecha_reserva, tipo_transaccion, id_cliente, id_vehiculo } = req.body;
  if (!fecha_reserva || !tipo_transaccion || !id_cliente || !id_vehiculo)
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  if (!['Compra', 'Arriendo'].includes(tipo_transaccion))
    return res.status(400).json({ error: 'tipo_transaccion debe ser "Compra" o "Arriendo"' });
  try {
    const { rows } = await pool.query(
      `INSERT INTO reserva (fecha_reserva, tipo_transaccion, id_cliente, id_vehiculo)
       VALUES ($1,$2,$3,$4) RETURNING id_reserva`,
      [fecha_reserva, tipo_transaccion, id_cliente, id_vehiculo]
    );
    res.status(201).json({
      message: 'Reserva registrada correctamente',
      id_reserva: rows[0].id_reserva,
    });
  } catch (err) {
    console.error(err);
    if (err.code === '23503')
      return res.status(400).json({ error: 'El cliente o vehículo indicado no existe' });
    res.status(500).json({ error: 'Error al registrar la reserva' });
  }
});

// DELETE /reservas/:id
router.delete('/:id', async (req, res) => {
  try {
    const { rowCount } = await pool.query(
      'DELETE FROM reserva WHERE id_reserva = $1',
      [req.params.id]
    );
    if (rowCount === 0)
      return res.status(404).json({ error: 'Reserva no encontrada' });
    res.json({ message: 'Reserva eliminada correctamente' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al eliminar la reserva' });
  }
});

module.exports = router;
