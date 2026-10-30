package sistema.ecommerce;

public class ProdutoFisico extends Produto {
    private static final double TAXA_FRETE = 5.0;
    private double peso;

    public ProdutoFisico(String nome, double precoBase, double peso) {
        super(nome, precoBase);
        this.peso = peso;
    }

    public double getPeso() {
        return peso;
    }

    @Override
    public double calcularPrecoFinal() {
        double custoFrete = getPeso() * TAXA_FRETE;
        return getPrecoBase() + custoFrete;
    }
}