class ProductManager {
  constructor() {
    
    this.products = [];
    this.nextId = 1; 
  }

  
  addProduct(title, description, price, thumbnail, code, stock) {
    
    if (!title || !description || !price || !thumbnail || !code || !stock) {
      console.log("❌ Todos los campos son obligatorios");
      return;
    }

    const codeExists = this.products.some((prod) => prod.code === code);
    if (codeExists) {
      console.log("❌ El código ya existe. Intenta con otro.");
      return;
    }

    
    const newProduct = {
      id: this.nextId++,
      title,
      description,
      price,
      thumbnail,
      code,
      stock,
    };

   
    this.products.push(newProduct);
    console.log("✅ Producto agregado correctamente:", newProduct);
  }

  
  getProducts() {
    return this.products;
  }

  getProductById(id) {
    const product = this.products.find((prod) => prod.id === id);
    if (!product) {
      console.log("⚠️ Not found");
      return null;
    }
    return product;
  }
}


const manager = new ProductManager();


manager.addProduct(
  "Gato de Peluche",
  "Peluche suave con forma de gato",
  1200,
  "img/gato-peluche.jpg",
  "ABC123",
  10
);

manager.addProduct(
  "Rascador para gato",
  "Rascador de cartón ecológico para gatos",
  3500,
  "img/rascador.jpg",
  "DEF456",
  5
);


manager.addProduct(
  "Cama de gato",
  "Cama acolchada con orejitas",
  4200,
  "img/cama.jpg",
  "ABC123", 
  7
);


console.log("\n📦 Lista de productos:");
console.log(manager.getProducts());


console.log("\n🔎 Buscar producto con ID 1:");
console.log(manager.getProductById(1));

console.log("\n🔎 Buscar producto con ID inexistente:");
console.log(manager.getProductById(99));
