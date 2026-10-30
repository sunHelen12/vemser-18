package gestao.imobiliaria;

public class Apartamento extends Imovel{
    private int numeroAndar;
    private double valorCondominio;

    public Apartamento(String endereco, double areaTotal, double valorAluguel, int numeroAndar, double valorCondominio) {
        super(endereco, areaTotal, valorAluguel);
        this.numeroAndar = numeroAndar;
        this.valorCondominio = valorCondominio;
    }

    public int getNumeroAndar() {
        return numeroAndar;
    }

    public double getValorCondominio() {
        return valorCondominio;
    }

    @Override
    public double calcularValorTotalLocacao() {
        return getValorCondominio() + super.calcularValorTotalLocacao();
    }
}
