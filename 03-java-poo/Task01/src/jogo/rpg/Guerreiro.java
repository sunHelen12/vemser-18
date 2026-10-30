package jogo.rpg;

public class Guerreiro extends Personagem{
    private int armaduraExtra;

    public Guerreiro(String nome, int vida, int nivel, int armaduraExtra) {
        super(nome, vida, nivel);
        this.armaduraExtra = armaduraExtra;
    }

    public int getArmaduraExtra() {
        return armaduraExtra;
    }

    @Override
    public int receberDano(int dano) {
        int danoReduzido = dano - getArmaduraExtra();

        if (danoReduzido < 0) {
            danoReduzido = 0;
        }

        return super.receberDano(danoReduzido);
    }

    @Override
    public void exibirInformacoes() {
        super.exibirInformacoes();
        System.out.println("Armadura Extra: " + getArmaduraExtra());
    }
}
