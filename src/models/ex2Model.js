class Veiculo {
    constructor(marca, modelo, ano) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }

    exibirDados() {
        console.log(`Marca: ${this.marca}, Modelo: ${this.modelo}, Ano: ${this.ano}`);
    }

    ligar() {
        console.log(`O veículo ${this.marca} ${this.modelo} foi ligado.`);
    }
}

class Carro extends Veiculo {
    constructor(marca, modelo, ano, quantidadePortas) {
        super(marca, modelo, ano);
        this.quantidadePortas = quantidadePortas;
    }

    abrirPortaMalas() {
        console.log(`O porta-malas do carro ${this.modelo} foi aberto.`);
    }
}

class Motocicleta extends Veiculo {
    constructor(marca, modelo, ano, cilindradas) {
        super(marca, modelo, ano);
        this.cilindradas = cilindradas;
    }

    empinar() {
        console.log(`A motocicleta ${this.modelo} está a empinar!`);
    }
}

const meuCarro = new Carro("Toyota", "Corolla", 2022, 4);
meuCarro.ligar();
meuCarro.abrirPortaMalas();
meuCarro.exibirDados();

const minhaMoto = new Honda = new Motocicleta("Honda", "CB 500", 2023, 500);
minhaMoto.ligar();
minhaMoto.empinar();
minhaMoto.exibirDados();