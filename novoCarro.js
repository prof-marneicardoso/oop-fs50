import Carro from "./carro.js";

// Cria um novo objeto
const civic = new Carro("Honda", "Civic");
const argo = new Carro("Fiat", "Argo");
const corolla = new Carro("Toyota", "Corolla");

civic.dirigir();
console.log(civic.marca);

argo.dirigir();
corolla.dirigir();
