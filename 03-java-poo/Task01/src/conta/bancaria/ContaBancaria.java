package conta.bancaria;

public class ContaBancaria {
    // para facilitar os testes, adicionei um saldo inicial para ninguém começar no 0
    private static final double SALDO_INICIAL = 350;
    private String titular;
    private int numeroConta;
    private double saldo;

    public ContaBancaria(String titular, int numeroConta) {
        this.titular = titular;
        this.numeroConta = numeroConta;
        this.saldo = SALDO_INICIAL; // todas as contas com saldo inicial de 350

    }

    public String getTitular() {
        return titular;
    }

    public int getNumeroConta() {
        return numeroConta;
    }

    public double getSaldo() {
        return saldo;
    }

    public double depositar (double valorDeposito) {
        if (valorDeposito <= 0){
            System.out.println("Valor inválido para depósito.");
            return saldo;
        }
        return this.saldo += valorDeposito;
    }

    public double sacar (double valorSaque) {
        if (valorSaque <= 0){
            System.out.println("Valor inválido para saque.");
            return saldo;
        }
        return this.saldo -= valorSaque;
    }

}
