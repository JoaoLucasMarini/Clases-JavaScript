class Conta {
    constructor(numero, titular, saldo = 0) {
        this.numero = numero;
        this.titular = titular;
        this.saldo = saldo;
    }

    depositar(valor) {
        this.saldo += valor;
    }

    sacar(valor) {
        if (valor <= this.saldo) {
            this.saldo -= valor;
            return true;
        }
        return false;
    }

    consultarSaldo() {
        return this.saldo;
    }
}

class ContaCorrente extends Conta {
    constructor(numero, titular, saldo, limite) {
        super(numero, titular, saldo);
        this.limite = limite;
    }
    
    sacar(valor) {
        if (valor <= (this.saldo + this.limite)) {
            this.saldo -= valor;
            return true;
        }
        console.log("Saldo e limite insuficientes.");
        return false;
    }
}

class ContaPoupanca extends Conta {
    constructor(numero, titular, saldo, taxaRendimento) {
        super(numero, titular, saldo);
        this.taxaRendimento = taxaRendimento;
    }

    calcularRendimento() {
        return this.saldo * this.taxaRendimento;
    }
}