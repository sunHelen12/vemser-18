package jogo.rpg;

import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner ler = new Scanner(System.in);
        int escolha = 1;

        do{
            System.out.println("===================== JOGO DE RPG ===================");
            System.out.println("""
                Jogador 1, escolha seu Personagem:
                1. Guerreiro
                2. Mago
                3. Arqueiro
                ===============
                0. Sair
                """);
            System.out.print("Escolha um Personagem: ");
            escolha = ler.nextInt();

            while (escolha < 0 || escolha > 3) {
                System.out.println("Escolha inválida. Tente novamente.");
                System.out.print("Escolha um Personagem: ");
                escolha = ler.nextInt();
            }

            // se digitou 0, não monta a luta e volta para o while do final
            if (escolha != 0) {
                Personagem personagem1 = null;
                Personagem personagem2 = null;

                switch (escolha){
                    case 1:
                        System.out.println("O Jogador 1 escolheu o Guerreiro!");
                        personagem1 = new Guerreiro("Guerreiro Milenar", 100, 10, 15);
                        break;
                    case 2:
                        System.out.println("O Jogador 1 escolheu o Mago!");
                        personagem1 = new Mago("Mago dos Feitiços", 80, 20, 15);
                        break;
                    case 3:
                        System.out.println("O Jogador 1 escolheu o Arqueiro!");
                        personagem1 = new Arqueiro("Arqueiro Maluco", 60, 15);
                        break;
                }

                System.out.println("================================================================= ");
                System.out.println("""
                    Jogador 2, escolha seu Personagem:
                    1. Guerreiro
                    2. Mago
                    3. Arqueiro
                    """);
                System.out.print("Escolha um Personagem: ");
                int escolha2 = ler.nextInt();

                while (escolha2 < 1 || escolha2 > 3) {
                    System.out.println("Escolha inválida. Tente novamente.");
                    System.out.print("Escolha um Personagem: ");
                    escolha2 = ler.nextInt();
                }

                switch (escolha2){
                    case 1:
                        System.out.println("O Jogador 2 escolheu o Guerreiro!");
                        personagem2 = new Guerreiro("Guerreiro da Espada Maluca", 100, 10, 15);
                        break;
                    case 2:
                        System.out.println("O Jogador 2 escolheu o Mago!");
                        personagem2 = new Mago("Mago Cinza", 80, 20, 15);
                        break;
                    case 3:
                        System.out.println("O Jogador 2 escolheu o Arqueiro!");
                        personagem2 = new Arqueiro("Arqueiro da Bahia", 60, 15);
                        break;
                }

                System.out.println("===================== COMBATE ===================");
                personagem1.exibirInformacoes();
                System.out.println("=================================================");
                personagem2.exibirInformacoes();

                // limite de turnos para evitar luta infinita
                int limiteTurnos = 10;
                int turno = 1;

                while (personagem1.getVida() > 0 && personagem2.getVida() > 0 && turno <= limiteTurnos) {
                    System.out.println("=== Turno " + turno + " ===");

                    int danoPersonagem1 = personagem1.atacar();
                    System.out.println(personagem1.getNome() + " atacou com " + danoPersonagem1 + " de dano.");
                    System.out.print(personagem2.getNome() + ": ");
                    System.out.println(personagem2.receberDano(danoPersonagem1));

                    if (personagem2.getVida() > 0) {
                        int danoPersonagem2 = personagem2.atacar();
                        System.out.println(personagem2.getNome() + " atacou com " + danoPersonagem2 + " de dano.");
                        System.out.print(personagem1.getNome() + ": ");
                        System.out.println(personagem1.receberDano(danoPersonagem2));
                    }

                    turno++;
                }

                System.out.println("===================== RESULTADO ===================");
                if (personagem1.getVida() == 0) {
                    System.out.println(personagem2.getNome() + " venceu!");
                } else if (personagem2.getVida() == 0) {
                    System.out.println(personagem1.getNome() + " venceu!");
                } else {
                    System.out.println("Limite de " + limiteTurnos + " turnos atingido.");

                    if (personagem1.getVida() > personagem2.getVida()) {
                        System.out.println(personagem1.getNome() + " venceu por ter mais vida!");
                    } else if (personagem2.getVida() > personagem1.getVida()) {
                        System.out.println(personagem2.getNome() + " venceu por ter mais vida!");
                    } else {
                        System.out.println("Empate! Os dois terminaram com a mesma vida.");
                    }
                }
            }
        }while (escolha !=0);

        ler.close();
    }
}