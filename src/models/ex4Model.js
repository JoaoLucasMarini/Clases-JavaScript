class FuncionarioEscola {
    constructor(nome, matricula) {
        this.nome = nome;
        this.matricula = matricula;
    }

    exibirDados() {
        console.log(`Nome: ${this.nome} | Matrícula: ${this.matricula}`);
    }
}

class Professor extends FuncionarioEscola {
    constructor(nome, matricula, disciplina) {
        super(nome, matricula);
        this.disciplina = disciplina;
    }

    ministrarAula() {
        console.log(`O professor ${this.nome} está a ministrar sua disciplina: ${this.disciplina}.`);
    }

    exibirDados() {
        super.exibirDados();
        console.log(`Disciplina: ${this.disciplina}`);
    }
}

class Coordenador extends FuncionarioEscola {
    constructor(nome, matricula, curso) {
        super(nome, matricula);
        this.curso = curso;
    }

    realizarReuniao() {
        console.log(`O coordenador ${this.nome} está a realizar uma reunião sobre o curso: ${this.curso}.`);
    }

    exibirDados() {
        super.exibirDados();
        console.log(`Curso responsável: ${this.curso}`);
    }
}