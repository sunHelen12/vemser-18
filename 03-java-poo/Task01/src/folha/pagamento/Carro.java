package folha.pagamento;

public class Carro extends Veiculo {
    private int quantidadePortas;
    private boolean temArCondicionado;

    public Carro(String marca, String modelo, int anoFabricacao, double precoBase, int quantidadePortas, boolean temArCondicionado) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.quantidadePortas = quantidadePortas;
        this.temArCondicionado = temArCondicionado;
    }

    public int getQuantidadePortas() {
        return quantidadePortas;
    }

    public boolean isTemArCondicionado() {
        return temArCondicionado;
    }

    // usei como base as regras de imposto oficial IPVA da Bahia de 2,5% para carros
    @Override
    public double calcularImposto() {
        double aliquotaCarrosBA = 0.025;
        int anoAtual = 2026;
        int idadeCarro = anoAtual - getAnoFabricacao();

        // inseção para carros de mais de 15 anos na Bahia
        if (idadeCarro > 15) {
            return 0.0;
        }

        return getPrecoBase() * aliquotaCarrosBA;
    }

    @Override
    public void exibirInformacoes() {
        super.exibirInformacoes();
        System.out.println("Quantidade de Portas: " + getQuantidadePortas());
        System.out.println("Ar-Condicionado: " + (isTemArCondicionado() ? "Sim" : "Não"));
    }
}
