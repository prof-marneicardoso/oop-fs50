

class Veiculo {
    // Propriedade Privada (encapsulada)
    #cor;

    // Construtor
    constructor(marcaInformadaPeloUsuario) {
        this.marca = marcaInformadaPeloUsuario;
    }

    // Método Público
    dirigir() {
        // console.log(`O carro da marca Honda e a cor preta`);
        console.log(`O carro da marca ${this.marca} e a cor ${this.#cor}`);
    }

    // Métodos para Manipular valores dos Atributos Privados
    
    // Setter (Atruibuir/Guardar um Valor)
    set atribuirCor(corInformadaPeloUsuario) {
        // A cor informada pelo usuário vai ser guardada na propriedade privada
        this.#cor = corInformadaPeloUsuario;
    }

    // Getter (Pegar/Retornar um Valor)
    get buscarCor() {
        return this.#cor;
    }
}

// Cria um novo objeto e informa a marca do carro
const novoCarro1 = new Veiculo("Fiat");
novoCarro1.dirigir();

// O usuário informa a cor desejada
novoCarro1.atribuirCor = "Azul";
novoCarro1.dirigir();
console.log(novoCarro1.buscarCor);

