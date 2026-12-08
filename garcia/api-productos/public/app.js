
const API_URL = '/productos';
const form = document.getElementById('form-producto');
const tabla = document.getElementById('tabla-productos');

async function cargarProductos() {
  const res = await fetch(API_URL);
  const productos = await res.json();

  tabla.innerHTML = '';
  productos.forEach(p => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${p.id}</td>
      <td>${p.nombre}</td>
      <td>$${p.precio}</td>
      <td>
        <button onclick="editarProducto(${p.id}, '${p.nombre}', ${p.precio})">Editar</button>
        <button onclick="eliminarProducto(${p.id})">Eliminar</button>
      </td>
    `;
    tabla.appendChild(tr);
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const nombre = document.getElementById('nombre').value.trim();
  const precio = Number(document.getElementById('precio').value);

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nombre, precio })
  });

  if (!res.ok) {
    const err = await res.json();
    alert(err.error || 'Error al registrar el producto');
    return;
  }

  form.reset();
  cargarProductos();
});

async function editarProducto(id, nombreActual, precioActual) {
  const nuevoNombre = prompt('Nuevo nombre:', nombreActual);
  const nuevoPrecio = prompt('Nuevo precio:', precioActual);
  if (nuevoNombre === null || nuevoPrecio === null) return;

  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nombre: nuevoNombre, precio: Number(nuevoPrecio) })
  });

  if (!res.ok) {
    const err = await res.json();
    alert(err.error || 'Error al actualizar el producto');
    return;
  }

  cargarProductos();
}

async function eliminarProducto(id) {
  const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) {
    const err = await res.json();
    alert(err.error || 'Error al eliminar el producto');
    return;
  }
  cargarProductos();
}

cargarProductos();