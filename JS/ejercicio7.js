class CuentaBancaria {
    #titular;
    #saldo;
    constructor(titular, saldoInicial = 0) {
        this.#titular = titular;
        this.#saldo = saldoInicial;
    }
    depositar(monto) {
        this.#saldo += monto;
        console.log(`Depósito exitoso. Nuevo saldo: ${this.#saldo}`);
    }
    retirar(monto) {
        if (monto > this.#saldo) {
            console.log("Fondos insuficientes para retirar.");
        } else {
            this.#saldo -= monto;
            console.log(`Retiro exitoso. Nuevo saldo: ${this.#saldo}`);
        }
    }
}
let cuenta = new CuentaBancaria("Ana Pérez", 1000);
cuenta.depositar(500);
cuenta.retirar(200);