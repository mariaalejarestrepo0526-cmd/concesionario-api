// index.js  –  Punto de entrada del servidor
require('dotenv').config();

const express    = require('express');
const cors       = require('cors');
const path       = require('path');

const vehiculosRouter = require('./routes/vehiculos');
const clientesRouter  = require('./routes/clientes');
const reservasRouter  = require('./routes/reservas');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middlewares ────────────────────────────────
app.use(cors());                          // Permite peticiones cross-origin
app.use(express.json());                  // Parsea body JSON
app.use(express.urlencoded({ extended: true }));

// Sirve el frontend estático desde /public
app.use(express.static(path.join(__dirname, 'public')));

// ── Rutas API ──────────────────────────────────
app.use('/vehiculos', vehiculosRouter);
app.use('/clientes',  clientesRouter);
app.use('/reservas',  reservasRouter);

// ── Health check ───────────────────────────────
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// ── Fallback: sirve index.html para rutas no-API
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── Iniciar servidor ───────────────────────────
app.listen(PORT, () => {
  console.log(`🚀  Servidor corriendo en http://localhost:${PORT}`);
});
