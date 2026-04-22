const fs = require("fs");
const path = require("path");
const Cliente = require("../models/Cliente");

// 1. Configuramos la ruta al archivo de usuarios
const rutaArchivo = path.join(__dirname, "../data/usuarios.json");

const obtenerUsuarios = () => {
  try {
    // 2. Leemos el archivo físico
    const contenido = fs.readFileSync(rutaArchivo, "utf-8");
    const listaUsuarios = JSON.parse(contenido);
    return { status: 200, data: listaUsuarios };
  } catch (error) {
    return { status: 500, data: [], message: "Error al leer usuarios" };
  }
};

const login = (email, password) => {
  try {
    // 3. Leemos el archivo para asegurarnos de tener los últimos usuarios
    const contenido = fs.readFileSync(rutaArchivo, "utf-8");
    const usuarios = JSON.parse(contenido);

    const usuarioEncontrado = usuarios.find(
      (u) => u.email === email && u.password === password,
    );

    if (usuarioEncontrado) {
      return {
        status: 200,
        data: usuarioEncontrado,
        message: "¡Bienvenido/a!",
      };
    } else {
      return { status: 401, data: null, message: "Credenciales incorrectas" };
    }
  } catch (error) {
    return { status: 500, data: null, message: "Error en el sistema de login" };
  }
};

module.exports = { obtenerUsuarios, login };
