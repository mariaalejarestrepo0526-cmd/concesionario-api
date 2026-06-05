// routes/vehiculos.js  –  PostgreSQL
const express = require('express');
const router  = express.Router();
const pool    = require('../db/postgres');

// GET /vehiculos
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM vehiculo ORDER BY id_vehiculo DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener vehículos' });
  }
});

// GET /vehiculos/:id
router.get('/:id', async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT * FROM vehiculo WHERE id_vehiculo = $1',
      [req.params.id]
    );
    if (rows.length === 0)
      return res.status(404).json({ error: 'Vehículo no encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener el vehículo' });
  }
});

// POST /vehiculos
router.post('/', async (req, res) => {
  const { marca, modelo, ano, precio, color, kilometraje, estado } = req.body;
  if (!marca || !modelo || !ano || !precio || !color || !kilometraje || !estado)
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  try {
    const { rows } = await pool.query(
      `INSERT INTO vehiculo (marca, modelo, ano, precio, color, kilometraje, estado)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id_vehiculo`,
      [marca, modelo, ano, precio, color, kilometraje, estado]
    );
    res.status(201).json({
      message: 'Vehículo registrado correctamente',
      id_vehiculo: rows[0].id_vehiculo,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al registrar el vehículo' });
  }
});

// DELETE /vehiculos/:id
router.delete('/:id', async (req, res) => {
  try {
    const { rowCount } = await pool.query(
      'DELETE FROM vehiculo WHERE id_vehiculo = $1',
      [req.params.id]
    );
    if (rowCount === 0)
      return res.status(404).json({ error: 'Vehículo no encontrado' });
    res.json({ message: 'Vehículo eliminado correctamente' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al eliminar el vehículo' });
  }
});

module.exports = router;
