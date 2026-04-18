// class Carro {
export default class Carro {
    // Método Construtor
    constructor(marcaInformadaPeloUsuario, modeloInformadoPeloUsuario) {
        // Recebendo os parâmetros
        this.marca = marcaInformadaPeloUsuario;
        this.modelo = modeloInformadoPeloUsuario; 
    }

    // Método público
    dirigir() {
        // console.log(`Faça um Test Drive no novo Honda Civic`);
        console.log(`Faça um Test Drive no novo ${this.marca} ${this.modelo}`);
    }
}

// // Cria um novo objeto
const novoCarro = new Carro("Honda", "Civic");
// novoCarro.dirigir();

// export default Carro;
