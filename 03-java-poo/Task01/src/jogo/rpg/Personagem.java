package jogo.rpg;

public class Personagem {
    private String nome;
    private int vida;
    private int nivel;

    public Personagem(String nome, int vida, int nivel) {
        this.nome = nome;
        this.vida = vida;
        this.nivel = nivel;
    }

    public String getNome() {
        return nome;
    }

    public int getVida() {
        return vida;
    }

    public int getNivel() {
        return nivel;
    }

    // adicionei um padrão de ataque
    public int atacar(){
        return 10 + getNivel();
    }

    public int receberDano(int dano) {
        // dano negativo não pode aumentar a vida
        if (dano < 0) {
            dano = 0;
        }

        vida = getVida() - dano;

        if (vida <= 0) {
            vida = 0;
            System.out.print("Sua vida chegou ao fim: ");
            return 0;
        } else if (dano == 0) {
            System.out.print("O ataque não causou dano, sua vida atual é: ");
            return vida;
        } else {
            System.out.print("Você sofreu dano, sua vida atual é: ");
            return vida;
        }
    }

    public void exibirInformacoes(){
        System.out.println("Nome do Personagem: " + getNome());
        System.out.println("Vida: " + getVida());
        System.out.println("Nivel: " + getNivel());
    }
}
