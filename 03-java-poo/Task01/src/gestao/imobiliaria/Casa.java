package gestao.imobiliaria;

public class Casa extends Imovel{
    private static final double TAXA_PISCINA = 0.05;
    private double tamanhoQuintal;
    private boolean possuiPiscina;

    public Casa(String endereco, double areaTotal, double valorAluguel, double tamanhoQuintal, boolean possuiPiscina) {
        super(endereco, areaTotal, valorAluguel);
        this.tamanhoQuintal = tamanhoQuintal;
        this.possuiPiscina = possuiPiscina;
    }

    public double getTamanhoQuintal() {
        return tamanhoQuintal;
    }

    public boolean isPossuiPiscina() {
        return possuiPiscina;
    }

    @Override
    public double calcularValorTotalLocacao() {
        double base = super.calcularValorTotalLocacao();
        if (possuiPiscina) {
            return base + base * TAXA_PISCINA;
        }
        return base;
    }
}
