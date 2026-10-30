package conta.bancaria;

public class ContaCorrente extends ContaBancaria{
    private static final double LIMITE = 300;

    public ContaCorrente(String titular, int numeroConta) {
        super(titular, numeroConta);
    }

    // regra: permissao de saque até um limite negativo pré-estipulado
    public boolean limitarSaque(double valorSaque) {
        return valorSaque > 0 && valorSaque <= getSaldo() + LIMITE;
    }

    @Override
    public double sacar(double valorSaque) {
        if (!limitarSaque(valorSaque)) {
            System.out.println("Saque Negado! Limite Insuficiente ou Valor do Saque Negativo!");
            return getSaldo();
        }
        return super.sacar(valorSaque);
    }
}
