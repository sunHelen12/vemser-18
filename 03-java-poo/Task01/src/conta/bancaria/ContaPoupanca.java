package conta.bancaria;

public class ContaPoupanca extends ContaBancaria{
    public ContaPoupanca(String titular, int numeroConta) {
        super(titular, numeroConta);
    }

    @Override
    public double sacar(double valorSaque) {
        if (valorSaque <= 0 || valorSaque > getSaldo()) {
            System.out.println("Valor de saque inválido ou Saldo é insuficiente.");
            return getSaldo();
        }
        return super.sacar(valorSaque);
    }

    // aumenta saldo por rendimento usando metodo depositar
    public double renderRendimento(double taxa) {
        double rendimento = getSaldo() * taxa;
        if (rendimento <= 0) {
            System.out.println("Sem rendimento para aplicar.");
            return getSaldo();
        }
        return depositar(rendimento);
    }
}
