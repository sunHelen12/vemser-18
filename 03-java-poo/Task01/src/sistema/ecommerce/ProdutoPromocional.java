package sistema.ecommerce;

public class ProdutoPromocional extends Produto {
    private static final double DESCONTO_FIXO = 0.05;

    public ProdutoPromocional(String nome, double precoBase) {
        super(nome, precoBase);
    }

    public double calcularDescontoFixo() {
        return getPrecoBase() * DESCONTO_FIXO;
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() - calcularDescontoFixo();
    }
}
