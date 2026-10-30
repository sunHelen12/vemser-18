package jogo.rpg;

import java.util.Random;

public class Arqueiro extends Personagem {

    public Arqueiro(String nome, int vida, int nivel) {
        super(nome, vida, nivel);
    }

    @Override
    public int atacar() {
        // sorteio de chance de acerto do arqueiro
        Random random = new Random();
        int sorteio = random.nextInt(100);

        // chance de 30%
        if (sorteio < 30) {
            return super.atacar() * 2;
        } else {
            return super.atacar();
        }
    }
}
