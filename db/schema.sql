-- ============================================================
--  concesionario – Schema para PostgreSQL (pgAdmin)
--  1. En pgAdmin: clic derecho en Databases → Create → Database
--     Nombre: concesionario
--  2. Clic derecho en concesionario → Query Tool
--  3. Pega este script y ejecuta (F5)
-- ============================================================

-- ── Tabla vehiculo ─────────────────────────────
CREATE TABLE IF NOT EXISTS vehiculo (
  id_vehiculo  SERIAL       PRIMARY KEY,
  marca        VARCHAR(80)  NOT NULL,
  modelo       VARCHAR(80)  NOT NULL,
  ano          INTEGER      NOT NULL,
  precio       NUMERIC(12,2) NOT NULL,
  color        VARCHAR(40)  NOT NULL,
  kilometraje  INTEGER      NOT NULL DEFAULT 0,
  estado       VARCHAR(10)  NOT NULL CHECK (estado IN ('Nuevo','Usado')) DEFAULT 'Nuevo'
);

-- ── Tabla cliente ──────────────────────────────
CREATE TABLE IF NOT EXISTS cliente (
  id_cliente  SERIAL       PRIMARY KEY,
  nombre      VARCHAR(120) NOT NULL,
  email       VARCHAR(120) NOT NULL UNIQUE,
  telefono    VARCHAR(20)  NOT NULL,
  ciudad      VARCHAR(80)  NOT NULL
);

-- ── Tabla reserva ──────────────────────────────
CREATE TABLE IF NOT EXISTS reserva (
  id_reserva       SERIAL      PRIMARY KEY,
  fecha_reserva    DATE        NOT NULL,
  tipo_transaccion VARCHAR(10) NOT NULL CHECK (tipo_transaccion IN ('Compra','Arriendo')),
  id_cliente       INTEGER     NOT NULL REFERENCES cliente(id_cliente) ON DELETE CASCADE ON UPDATE CASCADE,
  id_vehiculo      INTEGER     NOT NULL REFERENCES vehiculo(id_vehiculo) ON DELETE CASCADE ON UPDATE CASCADE
);

-- ── Datos de prueba ────────────────────────────
INSERT INTO vehiculo (marca, modelo, ano, precio, color, kilometraje, estado) VALUES
  ('Toyota',  'Corolla', 2022, 75000000, 'Blanco', 0,     'Nuevo'),
  ('Mazda',   'CX-5',    2020, 95000000, 'Gris',   32000, 'Usado'),
  ('Renault', 'Sandero', 2023, 58000000, 'Rojo',   0,     'Nuevo')
ON CONFLICT DO NOTHING;

INSERT INTO cliente (nombre, email, telefono, ciudad) VALUES
  ('Carlos Pérez', 'carlos@mail.com', '3001234567', 'Medellín'),
  ('Laura Gómez',  'laura@mail.com',  '3109876543', 'Bogotá')
ON CONFLICT DO NOTHING;
