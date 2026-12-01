class Produto {
    constructor(nome, preco) {
        this.nome = nome;
        this.preco = preco;
    }

    calcularPreco() {
        return this.preco;
    }

    exibirDados() {
        console.log(`Produto: ${this.nome} | Preço base: R$ ${this.preco.toFixed(2)}`);
    }
}

class ProdutoFisico extends Produto {
    constructor(nome, preco, peso, frete) {
        super(nome, preco);
        this.peso = peso;
        this.frete = frete;
    }

    calcularFrete() {
        return this.frete;
    }

    calcularPreco() {
        return this.preco + this.calcularFrete();
    }

    exibirDados() {
        super.exibirDados();
        console.log(`Peso: ${this.peso}kg | Frete: R$ ${this.frete.toFixed(2)} | Preço Final: R$ ${this.calcularPreco().toFixed(2)}`);
    }
}

class ProdutoDigital extends Produto {
    constructor(nome, preco, tamanhoArquivo) {
        super(nome, preco);
        this.tamanhoArquivo = tamanhoArquivo;
    }

    gerarLinkDownload() {
        return `https://download.sistema.com/produto/${this.nome.toLowerCase().replaceAll(' ', '-')}`;
    }

    calcularPreco() {
        return this.preco;
    }

    exibirDados() {
        super.exibirDados();
        console.log(`Tamanho do Arquivo: ${this.tamanhoArquivo} | Link: ${this.gerarLinkDownload()}`);
    }
}