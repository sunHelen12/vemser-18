package venda.ingressos;

public class IngressoVIP extends Ingresso {
    private static final double CUSTO_OPEN_BAR = 80.0;
    private double valorCamarote;
    private boolean temOpenBar;

    public IngressoVIP(String nomeEvento, double precoBase, double valorCamarote, boolean temOpenBar) {
        super(nomeEvento, precoBase);
        this.valorCamarote = valorCamarote;
        this.temOpenBar = temOpenBar;
    }

    public double getValorCamarote() {
        return valorCamarote;
    }

    public boolean isTemOpenBar() {
        return temOpenBar;
    }

    @Override
    public double calcularPrecoFinal() {
        double total = super.calcularPrecoFinal() + valorCamarote;
        if (temOpenBar) {
            total += CUSTO_OPEN_BAR;
        }
        return total;
    }
}