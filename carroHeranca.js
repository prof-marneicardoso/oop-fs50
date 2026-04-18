
class Veiculo {
    constructor(marcaInformada, modeloInformado) {
        this.marca = marcaInformada;
        this.modelo = modeloInformado;
    }

    mostrarVeiculo(tipoInformado) {
        // console.log(`Tipo de veículo: carro`);
        console.log(`Tipo de veículo: ${tipoInformado}`);
    }
}

// Cria uma nova Classe que Herda da Classe Veiculo
class Carro extends Veiculo {
    // constructor(marca, modelo) {
    //     // Chama o Construtor da Classe Mãe para usar os seus dados
    //     super(marca, modelo);
    // }
    
    // Test Drive
    dirigir() {
        // console.log(`Faça um Test Drive no novo Honda Civic`);
        console.log(`Faça um Test Drive no novo ${this.marca} ${this.modelo}`);
    }
}

// Cria um novo objeto
const novoCarro = new Carro("Ford", "Mustang");
novoCarro.mostrarVeiculo("carro");
novoCarro.dirigir();
