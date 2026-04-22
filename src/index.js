/* =========================================================================
   ETAPA 1: LÓGICA CON FILE SYSTEM (FS) Y CONTROLADORES LOCALES
   (Código comentado para referencia - No se ejecuta en ESM)
   -------------------------------------------------------------------------
   En esta etapa aprendimos a manejar archivos .json propios usando 
   require() y module.exports. 
   
   Nota: Para volver a usar este código en un proyecto con "type": "module",
   habría que convertir los 'require' en 'import'.
=========================================================================

/* const path = require("path");
const productosController = require("./controllers/productosController");
const usuariosController = require("./controllers/usuariosController");
const ventasController = require("./controllers/ventasController");

const apiCafeteria = (metodo, cuerpo = null) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (metodo === "GET") resolve({ ...productosController.obtenerProductos(), ok: true });
      else if (metodo === "POST") resolve({ ...productosController.crearProducto(cuerpo), ok: true });
      else if (metodo === "COMPRAR") resolve({ ...ventasController.registrarVenta(cuerpo), ok: true });
    }, 1500);
  });
};

... (Resto del código anterior) ...
*/

// =========================================================================
//   ETAPA 2: PRE-ENTREGA TECHLAB - FAKESTORE API (ESM)
//   Requerimiento #2: Gestión de productos desde la terminal usando fetch.
// =========================================================================

const API_URL = "https://fakestoreapi.com";

/**
 * Función principal para ejecutar el sistema según los comandos de la terminal.
 * Se apoya en process.argv para capturar los parámetros de entrada.
 */
const ejecutarSistema = async () => {
  try {
    // Captura de argumentos: [ACCION, RUTA, TITULO, PRECIO, CATEGORIA]
    // Ejemplo: npm run start GET products/1
    const [accion, ruta, titulo, precio, categoria] = process.argv.slice(2);

    // Si no hay comando, mostramos el menú de ayuda
    if (!accion) {
      console.log("\n☕ BIENVENIDO A TECHLAB - GESTIÓN DE PRODUCTOS");
      console.log("-----------------------------------------------");
      console.log("Comandos disponibles:");
      console.log("> GET products              (Ver todos los productos)");
      console.log("> GET products/{id}         (Ver un producto específico)");
      console.log(
        "> POST products {t} {p} {c} (Crear: título, precio, categoría)",
      );
      console.log("> DELETE products/{id}      (Eliminar un producto)");
      console.log("-----------------------------------------------\n");
      return;
    }

    const metodo = accion.toUpperCase();

    // --- REQUERIMIENTO: CONSULTAR PRODUCTOS (GET) ---
    if (metodo === "GET" && ruta) {
      console.log(`⏳ [HTTP] Consultando a FakeStore: ${ruta}...`);

      const response = await fetch(`${API_URL}/${ruta}`);
      const data = await response.json();

      console.log("✅ RESULTADO RECIBIDO:");

      if (Array.isArray(data)) {
        // Si es una lista, la mostramos en una tabla linda
        console.table(
          data.map((p) => ({
            id: p.id,
            title: p.title.substring(0, 30) + "...",
            price: `$${p.price}`,
          })),
        );
      } else {
        // Si es un solo objeto, lo mostramos completo
        console.log(data);
      }
    }

    // --- REQUERIMIENTO: CREAR PRODUCTO (POST) ---
    else if (metodo === "POST" && ruta === "products") {
      console.log(`⏳ [HTTP] Enviando nuevo producto a la API...`);

      const nuevoProd = {
        title: titulo || "Producto Nuevo",
        price: parseFloat(precio) || 0.0,
        category: categoria || "varios",
        description: "Descripción cargada desde terminal TechLab",
        image: "https://i.pravatar.cc",
      };

      const response = await fetch(`${API_URL}/products`, {
        method: "POST",
        body: JSON.stringify(nuevoProd),
      });

      const data = await response.json();
      console.log(`✨ PRODUCTO CREADO (ID: ${data.id})`);
      console.log("Resumen:", {
        title: nuevoProd.title,
        price: nuevoProd.price,
      });
    }

    // --- REQUERIMIENTO: ELIMINAR PRODUCTO (DELETE) ---
    else if (metodo === "DELETE" && ruta.startsWith("products/")) {
      console.log(`⏳ [HTTP] Solicitando eliminación de: ${ruta}...`);

      const response = await fetch(`${API_URL}/${ruta}`, {
        method: "DELETE",
      });

      const data = await response.json();
      console.log("🗑️ RESPUESTA API:", data);
      console.log(
        "✅ Operación completada: Producto eliminado en el servidor.",
      );
    } else {
      console.log(
        "⚠️ Comando no reconocido. Ejemplo: npm run start GET products",
      );
    }
  } catch (error) {
    console.error("❌ ERROR EN LA OPERACIÓN:", error.message);
  }
};

// Arrancamos el programa
ejecutarSistema();
