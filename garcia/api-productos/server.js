
const express = require('express');
const app = express();
const PORT = 3000;

// Permite recibir datos en formato JSON
app.use(express.json());
// Sirve los archivos estáticos de la carpeta public
app.use(express.static('public'));

// "Base de datos" temporal en memoria
let productos = [
    { id: 1, nombre: 'Laptop', precio: 850 },
    { id: 2, nombre: 'Mouse', precio: 15 },
    { id: 3, nombre: 'Teclado', precio: 25 }
];
let siguienteId = 4;

// Aquí se agregarán las rutas (Partes 2 a 4)
// Buscar productos por nombre usando query params (?nombre=mouse)
app.get('/buscar', (req, res) => {
    const nombre = (req.query.nombre || '').trim().toLowerCase();
    const resultados = productos.filter(p =>
        p.nombre.toLowerCase().includes(nombre)
    );
    res.json(resultados);
});

// Listar todos los productos
app.get('/productos', (req, res) => {
    res.json(productos);
});

// Obtener un producto por su id
app.get('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const producto = productos.find(p => p.id === id);
    if (!producto) {
        return res.status(404)
            .json({ error: 'Producto no encontrado' });
    }
    res.json(producto);
});

// Crear un producto nuevo
app.post('/productos', (req, res) => {
    const { nombre, precio } = req.body;
    const precioNum = Number(precio);
    if (!nombre || precio === undefined || precio === '' || Number.isNaN(precioNum) || precioNum < 0) {
        return res.status(400).json({
            error: 'Nombre y precio válido (número mayor o igual a 0) son obligatorios'
        });
    }
    const nuevo = {
        id: siguienteId++,
        nombre: String(nombre).trim(),
        precio: precioNum
    };
    productos.push(nuevo);
    res.status(201).json(nuevo);
});

// Actualizar un producto
app.put('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const producto = productos.find(p => p.id === id);
    if (!producto) {
        return res.status(404)
            .json({ error: 'Producto no encontrado' });
    }
    const { nombre, precio } = req.body;
    if (nombre !== undefined) {
        if (!String(nombre).trim()) {
            return res.status(400).json({
                error: 'El nombre no puede estar vacío'
            });
        }
        producto.nombre = String(nombre).trim();
    }
    if (precio !== undefined) {
        const precioNum = Number(precio);
        if (precio === '' || Number.isNaN(precioNum) || precioNum < 0) {
            return res.status(400).json({
                error: 'El precio debe ser un número mayor o igual a 0'
            });
        }
        producto.precio = precioNum;
    }
    res.json(producto);
});

// Eliminar un producto
app.delete('/productos/:id', (req, res) => {
    const id = Number(req.params.id);
    const existe = productos.some(p => p.id === id);
    if (!existe) {
        return res.status(404)
            .json({ error: 'Producto no encontrado' });
    }
    productos = productos.filter(p => p.id !== id);
    res.json({ mensaje: 'Producto eliminado' });
});

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});