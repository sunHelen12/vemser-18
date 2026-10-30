package sistema.ecommerce;

public class ProdutoDigital extends Produto {
    // Aqui há a definição de uma variável Final para ela ser constante a Taxa de transferência de download.
    private static final double TAXA_TRANSFERENCIA = 0.2;
    private double tamanhoArquivoMB;

    public ProdutoDigital(String nome, double precoBase, double tamanhoArquivoMB) {
        super(nome, precoBase);
        this.tamanhoArquivoMB = tamanhoArquivoMB;
    }

    public double getTamanhoArquivoMB() {
        return tamanhoArquivoMB;
    }

    public double calcularTaxaDownload() {
        return getTamanhoArquivoMB() * TAXA_TRANSFERENCIA;
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() + calcularTaxaDownload();
    }
}