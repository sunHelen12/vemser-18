package jogo.rpg;

public class Mago  extends Personagem{
    private int mana;

    public Mago(String nome, int vida, int nivel, int mana) {
        super(nome, vida, nivel);
        this.mana = mana;
    }

    public int getMana() {
        return mana;
    }

    @Override
    public int atacar() {
        int bonusEspecial = 15;
        // defini um número mínimo de mana para usar o ataque especial
        int minimoDeMana = 5;

        if (getMana() >= minimoDeMana) {
            mana -= minimoDeMana;
            return super.atacar() + bonusEspecial;
        } else {
            return super.atacar();
        }
    }

    @Override
    public void exibirInformacoes() {
        super.exibirInformacoes();
        System.out.println("Mana: " + getMana());
    }
}
