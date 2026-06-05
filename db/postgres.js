require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  host:     process.env.DB_HOST     || 'localhost',
  port:     parseInt(process.env.DB_PORT) || 5432,
  user:     process.env.DB_USER     || 'postgres',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME     || 'concesionario',
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
});

const MAX_RETRIES = 5;
const RETRY_DELAY_MS = 3000;

async function connectWithRetry(attempt = 1) {
  try {
    const client = await pool.connect();
    console.log('✅  Conectado a PostgreSQL:', process.env.DB_NAME);
    client.release();
  } catch (err) {
    if (attempt >= MAX_RETRIES) {
      console.error(`❌  No se pudo conectar a PostgreSQL tras ${MAX_RETRIES} intentos:`, err.message);
      process.exit(1);
    }
    console.warn(`⚠️  Intento ${attempt}/${MAX_RETRIES} fallido. Reintentando en ${RETRY_DELAY_MS / 1000}s...`);
    await new Promise(res => setTimeout(res, RETRY_DELAY_MS));
    return connectWithRetry(attempt + 1);
  }
}

connectWithRetry();

module.exports = pool;
