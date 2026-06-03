CREATE TABLE categorias (
    id INT AUTO_INCREMENT PRIMARY KEY, 
    nombre VARCHAR(100) NOT NULL, 
    descripcion VARCHAR(255), 
    createdAt DATETIME NOT NULL DEFAULT current_timestamp(), 
    updatedAt DATETIME NOT NULL DEFAULT current_timestamp()
);

CREATE TABLE productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    categoria_id INT,
    -- El secreto está en esta línea:
    FOREIGN KEY (categoria_id) REFERENCES categorias(id) ON DELETE CASCADE
);
