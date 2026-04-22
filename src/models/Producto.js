class Producto {
  constructor(id, type, name, price, description, stock, image) {
    this.id = id;
    this.type = type;
    this.name = name;
    this.price = price;
    this.description = description;
    this.stock = stock;
    this.image = image;
  }

  // Ejemplo de un método (como en Java)
  mostrarResumen() {
    return `${this.name} - $${this.price} (${this.stock} unidades)`;
  }
}

module.exports = Producto;
