const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
app.use(express.json());

// Configuración DIRECTA en el código (sin archivo .env)
const pool = mysql.createPool({
    host: 'localhost',       // Tu DB_HOST
    user: 'root',            // Tu DB_USER
    password: '',            // Tu DB_PASSWORD (vacío en XAMPP)
    database: 'inf133_db',   // Tu DB_NAME
    waitForConnections: true,
    connectionLimit: 10
});

// 1. POST /categorias
app.post('/categorias', async (req, res) => {
    const { nombre, descripcion } = req.body;
    if (!nombre) return res.status(400).json({ error: 'El nombre es obligatorio' });
    try {
        const [result] = await pool.query('INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)', [nombre, descripcion]);
        res.status(201).json({ id: result.insertId, nombre, descripcion });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 2. GET /categorias
app.get('/categorias', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM categorias');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 3. GET /categorias/:id (Incluye productos)
app.get('/categorias/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [catRows] = await pool.query('SELECT * FROM categorias WHERE id = ?', [id]);
        if (catRows.length === 0) return res.status(404).json({ error: 'Categoría no encontrada' });

        const [prodRows] = await pool.query('SELECT * FROM productos WHERE categoria_id = ?', [id]);
        
        // CORRECCIÓN: Extraemos el primer objeto del arreglo de la categoría
        const categoria = catRows[0];
        categoria.productos = prodRows;

        res.json(categoria);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 4. PATCH /categorias/:id
app.patch('/categorias/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre, descripcion } = req.body;
    try {
        const query = `
            UPDATE categorias 
            SET nombre = COALESCE(?, nombre), 
                descripcion = COALESCE(?, descripcion), 
                updatedAt = CURRENT_TIMESTAMP() 
            WHERE id = ?`;
        const [result] = await pool.query(query, [nombre, descripcion, id]);
        if (result.affectedRows === 0) return res.status(404).json({ error: 'Categoría no encontrada' });
        res.json({ message: 'Categoría actualizada correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 5. DELETE /categorias/:id (Delegando la cascada a SQL)
app.delete('/categorias/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM categorias WHERE id = ?', [id]);
        if (result.affectedRows === 0) return res.status(404).json({ error: 'Categoría no encontrada' });
        res.json({ message: 'Categoría eliminada. SQL borró los productos en cascada automáticamente.' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Puerto directo
app.listen(3000, () => console.log('Servidor corriendo en el puerto 3000'));
