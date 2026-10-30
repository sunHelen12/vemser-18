package folha.pagamento;

public class Caminhao extends Veiculo{
    private double capacidadeCargaToneladas;
    private int quantidadeEixos;

    public Caminhao(String marca, String modelo, int anoFabricacao, double precoBase, double capacidadeCargaToneladas, int quantidadeEixos) {
        super(marca, modelo, anoFabricacao, precoBase);
        this.capacidadeCargaToneladas =  capacidadeCargaToneladas;
        this.quantidadeEixos = quantidadeEixos;
    }

    public double getCapacidadeCargaToneladas() {
        return capacidadeCargaToneladas;
    }

    public int getQuantidadeEixos() {
        return quantidadeEixos;
    }

    // usei como base as regras de imposto oficial IPVA da Bahia de 1% para caminhões
    @Override
    public double calcularImposto() {
        double aliquotaCaminhaoBA = 0.01;
        int anoAtual = 2026;
        int idadeCaminhao = anoAtual - getAnoFabricacao();

        // inseção para caminhoes de mais de 15 anos na Bahia
        if (idadeCaminhao > 15) {
            return 0.0;
        }
        // regra fictícia
        return getPrecoBase() * aliquotaCaminhaoBA + getQuantidadeEixos() * 100 + getCapacidadeCargaToneladas() * 50;
    }

    @Override
    public void exibirInformacoes() {
        super.exibirInformacoes();
        System.out.println("Capacidade de Carga: " + getCapacidadeCargaToneladas() + " t");
        System.out.println("Quantidade de Eixos: " + getQuantidadeEixos());
    }
}
