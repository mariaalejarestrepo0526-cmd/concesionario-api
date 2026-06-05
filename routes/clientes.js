// routes/clientes.js  –  PostgreSQL
const express = require('express');
const router  = express.Router();
const pool    = require('../db/postgres');

// GET /clientes
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM cliente ORDER BY id_cliente DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener clientes' });
  }
});

// GET /clientes/:id
router.get('/:id', async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT * FROM cliente WHERE id_cliente = $1',
      [req.params.id]
    );
    if (rows.length === 0)
      return res.status(404).json({ error: 'Cliente no encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al obtener el cliente' });
  }
});

// POST /clientes
router.post('/', async (req, res) => {
  const { nombre, email, telefono, ciudad } = req.body;
  if (!nombre || !email || !telefono || !ciudad)
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  try {
    const { rows } = await pool.query(
      `INSERT INTO cliente (nombre, email, telefono, ciudad)
       VALUES ($1,$2,$3,$4) RETURNING id_cliente`,
      [nombre, email, telefono, ciudad]
    );
    res.status(201).json({
      message: 'Cliente registrado correctamente',
      id_cliente: rows[0].id_cliente,
    });
  } catch (err) {
    console.error(err);
    if (err.code === '23505')
      return res.status(400).json({ error: 'Ya existe un cliente con ese email' });
    res.status(500).json({ error: 'Error al registrar el cliente' });
  }
});

// DELETE /clientes/:id
router.delete('/:id', async (req, res) => {
  try {
    const { rowCount } = await pool.query(
      'DELETE FROM cliente WHERE id_cliente = $1',
      [req.params.id]
    );
    if (rowCount === 0)
      return res.status(404).json({ error: 'Cliente no encontrado' });
    res.json({ message: 'Cliente eliminado correctamente' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al eliminar el cliente' });
  }
});

module.exports = router;
