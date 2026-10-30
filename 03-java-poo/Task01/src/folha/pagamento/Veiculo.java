package folha.pagamento;

public class Veiculo {
    private String marca;
    private String modelo;
    private int anoFabricacao;
    private double precoBase;

    public Veiculo(String marca, String modelo, int anoFabricacao, double precoBase) {
        this.marca = marca;
        this.modelo = modelo;
        this.anoFabricacao = anoFabricacao;
        this.precoBase = precoBase;
    }

    public String getMarca() {
        return marca;
    }

    public String getModelo() {
        return modelo;
    }

    public int getAnoFabricacao() {
        return anoFabricacao;
    }

    public double getPrecoBase() {
        return precoBase;
    }

    public double calcularImposto() {
        return getPrecoBase();
    }

    public void exibirInformacoes() {
        System.out.println("Marca do Veículo: " + getMarca());
        System.out.println("Modelo do Veículo: " + getModelo());
        System.out.println("Ano de Fabricação do Veículo: " + getAnoFabricacao());
        System.out.println("Preço Base: " + getPrecoBase());
    }
}
