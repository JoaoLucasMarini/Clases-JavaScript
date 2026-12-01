class Funcionario {
    constructor(nome, salario) {
        this.nome = nome;
        this.salario = salario;
    }

    aumentarSalario(percentual) {
        this.salario *= percentual;
    }

    exibirDados() {
        console.log(`Nome: ${this.nome} | Salário: R$ ${this.salario.toFixed(2)}`);
    }
}

class Gerente extends Funcionario {
    constructor(nome, salario, departamento, bonus) {
        super(nome, salario)
        this.departamento = departamento;
        this.bonus = bonus;
    }

    calcularSalario() {
        return this.salario + this.bonus;
    }

    exibirDados() {
        super.exibirDados();
        console.log(`Departamento: ${this.departamento} | Bônus: R$ ${this.bonus.toFixed(2)} | Salário Total: R$ ${this.calcularSalario().toFixed(2)}`);
    }
}

