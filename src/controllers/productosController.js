const fs = require("fs");
const path = require("path");

const rutaArchivo = path.join(__dirname, "../data/productos.json");

const obtenerProductos = () => {
  try {
    const contenido = fs.readFileSync(rutaArchivo, "utf-8");
    return { status: 200, data: JSON.parse(contenido) };
  } catch (error) {
    return { status: 500, data: [], message: "Error al leer" };
  }
};

const crearProducto = (nuevo) => {
  try {
    const contenido = fs.readFileSync(rutaArchivo, "utf-8");
    const listaProductos = JSON.parse(contenido);

    // Ajustamos para que coincida con tu JSON (id, name, price, etc.)
    const nuevoConId = {
      id: Date.now().toString(),
      type: nuevo.type || "grano",
      name: nuevo.name || "Nuevo Café",
      price: nuevo.price || 0,
      description: nuevo.description || "",
      stock: nuevo.stock || 0,
      image: nuevo.image || "default.jpg",
    };

    listaProductos.push(nuevoConId);
    fs.writeFileSync(rutaArchivo, JSON.stringify(listaProductos, null, 2));

    return { status: 201, data: nuevoConId };
  } catch (error) {
    return { status: 500, data: null, message: "Error al guardar" };
  }
};

module.exports = { obtenerProductos, crearProducto };
