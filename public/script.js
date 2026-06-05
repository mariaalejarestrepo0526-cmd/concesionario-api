// public/script.js
// Lógica del frontend: conecta los tres formularios con la API Express.
// La URL base se adapta automáticamente: en local usa localhost:3000,
// en Railway usa el dominio público del proyecto.

const BASE_URL = window.location.origin; // funciona local Y en Railway

// ═══════════════════════════════════════════════════════════
//  UTILIDADES
// ═══════════════════════════════════════════════════════════

/** Muestra un mensaje de feedback debajo del formulario */
function showMessage(containerId, message, isError = false) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.textContent = message;
  el.style.color = isError ? '#e74c3c' : '#27ae60';
  setTimeout(() => (el.textContent = ''), 4000);
}

/** Vacía un formulario por su id */
function resetForm(formId) {
  document.getElementById(formId)?.reset();
}

// ═══════════════════════════════════════════════════════════
//  VEHÍCULOS
// ═══════════════════════════════════════════════════════════

async function registrarVehiculo(event) {
  event.preventDefault();

  const body = {
    marca:       document.getElementById('marca').value.trim(),
    modelo:      document.getElementById('modelo').value.trim(),
    ano:         document.getElementById('ano').value,
    precio:      document.getElementById('precio').value,
    color:       document.getElementById('color').value.trim(),
    kilometraje: document.getElementById('kilometraje').value,
    estado:      document.getElementById('estado').value,
  };

  try {
    const res  = await fetch(`${BASE_URL}/vehiculos`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Error desconocido');

    showMessage('msg-vehiculo', `✅ ${data.message} (ID: ${data.id_vehiculo})`);
    resetForm('form-vehiculo');
    cargarVehiculos();
  } catch (err) {
    showMessage('msg-vehiculo', `❌ ${err.message}`, true);
  }
}

async function cargarVehiculos() {
  try {
    const res   = await fetch(`${BASE_URL}/vehiculos`);
    const lista = await res.json();
    const tbody = document.getElementById('tabla-vehiculos');
    if (!tbody) return;

    tbody.innerHTML = lista.map(v => `
      <tr>
        <td>${v.id_vehiculo}</td>
        <td>${v.marca}</td>
        <td>${v.modelo}</td>
        <td>${v.ano}</td>
        <td>$${Number(v.precio).toLocaleString('es-CO')}</td>
        <td>${v.color}</td>
        <td>${Number(v.kilometraje).toLocaleString('es-CO')} km</td>
        <td>${v.estado}</td>
        <td>
          <button onclick="eliminarVehiculo(${v.id_vehiculo})" class="btn-eliminar">
            Eliminar
          </button>
        </td>
      </tr>`).join('');
  } catch (err) {
    console.error('Error cargando vehículos:', err);
  }
}

async function eliminarVehiculo(id) {
  if (!confirm(`¿Eliminar vehículo #${id}?`)) return;
  try {
    const res  = await fetch(`${BASE_URL}/vehiculos/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    showMessage('msg-vehiculo', `✅ ${data.message}`);
    cargarVehiculos();
  } catch (err) {
    showMessage('msg-vehiculo', `❌ ${err.message}`, true);
  }
}

// ═══════════════════════════════════════════════════════════
//  CLIENTES
// ═══════════════════════════════════════════════════════════

async function registrarCliente(event) {
  event.preventDefault();

  const body = {
    nombre:   document.getElementById('nombre').value.trim(),
    email:    document.getElementById('email').value.trim(),
    telefono: document.getElementById('telefono').value.trim(),
    ciudad:   document.getElementById('ciudad').value.trim(),
  };

  try {
    const res  = await fetch(`${BASE_URL}/clientes`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Error desconocido');

    showMessage('msg-cliente', `✅ ${data.message} (ID: ${data.id_cliente})`);
    resetForm('form-cliente');
    cargarClientes();
  } catch (err) {
    showMessage('msg-cliente', `❌ ${err.message}`, true);
  }
}

async function cargarClientes() {
  try {
    const res   = await fetch(`${BASE_URL}/clientes`);
    const lista = await res.json();
    const tbody = document.getElementById('tabla-clientes');
    if (!tbody) return;

    tbody.innerHTML = lista.map(c => `
      <tr>
        <td>${c.id_cliente}</td>
        <td>${c.nombre}</td>
        <td>${c.email}</td>
        <td>${c.telefono}</td>
        <td>${c.ciudad}</td>
        <td>
          <button onclick="eliminarCliente(${c.id_cliente})" class="btn-eliminar">
            Eliminar
          </button>
        </td>
      </tr>`).join('');
  } catch (err) {
    console.error('Error cargando clientes:', err);
  }
}

async function eliminarCliente(id) {
  if (!confirm(`¿Eliminar cliente #${id}?`)) return;
  try {
    const res  = await fetch(`${BASE_URL}/clientes/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    showMessage('msg-cliente', `✅ ${data.message}`);
    cargarClientes();
  } catch (err) {
    showMessage('msg-cliente', `❌ ${err.message}`, true);
  }
}

// ═══════════════════════════════════════════════════════════
//  RESERVAS
// ═══════════════════════════════════════════════════════════

async function registrarReserva(event) {
  event.preventDefault();

  const body = {
    fecha_reserva:    document.getElementById('fecha_reserva').value,
    tipo_transaccion: document.getElementById('tipo_transaccion').value,
    id_cliente:       document.getElementById('id_cliente').value,
    id_vehiculo:      document.getElementById('id_vehiculo').value,
  };

  try {
    const res  = await fetch(`${BASE_URL}/reservas`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Error desconocido');

    showMessage('msg-reserva', `✅ ${data.message} (ID: ${data.id_reserva})`);
    resetForm('form-reserva');
    cargarReservas();
  } catch (err) {
    showMessage('msg-reserva', `❌ ${err.message}`, true);
  }
}

async function cargarReservas() {
  try {
    const res   = await fetch(`${BASE_URL}/reservas`);
    const lista = await res.json();
    const tbody = document.getElementById('tabla-reservas');
    if (!tbody) return;

    tbody.innerHTML = lista.map(r => `
      <tr>
        <td>${r.id_reserva}</td>
        <td>${r.fecha_reserva ? r.fecha_reserva.slice(0,10) : ''}</td>
        <td>${r.tipo_transaccion}</td>
        <td>${r.cliente_nombre} (ID: ${r.id_cliente})</td>
        <td>${r.vehiculo_marca} ${r.vehiculo_modelo} ${r.vehiculo_ano} (ID: ${r.id_vehiculo})</td>
        <td>
          <button onclick="eliminarReserva(${r.id_reserva})" class="btn-eliminar">
            Eliminar
          </button>
        </td>
      </tr>`).join('');
  } catch (err) {
    console.error('Error cargando reservas:', err);
  }
}

async function eliminarReserva(id) {
  if (!confirm(`¿Eliminar reserva #${id}?`)) return;
  try {
    const res  = await fetch(`${BASE_URL}/reservas/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    showMessage('msg-reserva', `✅ ${data.message}`);
    cargarReservas();
  } catch (err) {
    showMessage('msg-reserva', `❌ ${err.message}`, true);
  }
}

// ═══════════════════════════════════════════════════════════
//  INIT – Carga inicial al abrir la página
// ═══════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  cargarVehiculos();
  cargarClientes();
  cargarReservas();

  // Enlaza formularios si existen en el HTML del docente
  document.getElementById('form-vehiculo')?.addEventListener('submit', registrarVehiculo);
  document.getElementById('form-cliente')?.addEventListener('submit',  registrarCliente);
  document.getElementById('form-reserva')?.addEventListener('submit',  registrarReserva);
});
