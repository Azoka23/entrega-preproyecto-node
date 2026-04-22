const fs = require("fs");
const path = require("path");

const rutaArchivo = path.join(__dirname, "../data/ventas.json");

const registrarVenta = (datosVenta) => {
  try {
    const contenido = fs.readFileSync(rutaArchivo, "utf-8");
    const ventas = JSON.parse(contenido);

    // Creamos el ticket de venta
    const nuevaVenta = {
      idVenta: Date.now().toString(),
      fecha: new Date().toLocaleString(),
      cliente: datosVenta.cliente || "Anónimo",
      productos: datosVenta.carrito, // Aquí llegará el carrito de React
      total: datosVenta.total || 0,
    };

    ventas.push(nuevaVenta);
    fs.writeFileSync(rutaArchivo, JSON.stringify(ventas, null, 2));

    return {
      status: 201,
      data: nuevaVenta,
      message: "Venta registrada con éxito",
    };
  } catch (error) {
    return { status: 500, message: "Error al procesar la venta" };
  }
};

module.exports = { registrarVenta };
