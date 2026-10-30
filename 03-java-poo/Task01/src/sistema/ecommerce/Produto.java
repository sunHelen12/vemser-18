package sistema.ecommerce;

public class Produto {
    private String nome;
    private double precoBase;

    public Produto(String nome, double precoBase) {
        this.nome = nome;
        this.precoBase = precoBase;
    }

    public String getNome() {
        return nome;
    }

    public double getPrecoBase() {
        return precoBase;
    }

    public double calcularPrecoFinal() {
        return precoBase;
    }

    public void exibirInformacoes(){
        System.out.println("Nome do Produto: " + getNome());
        System.out.println("Preço Total do Produto: " + calcularPrecoFinal());
    }
}