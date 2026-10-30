package venda.ingressos;

import java.util.ArrayList;
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner ler = new Scanner(System.in);
        ler.useLocale(Locale.US);

        ArrayList<Ingresso> ingressos = new ArrayList<>();

        int escolha;

        do {
            System.out.println("==================== Venda de Ingressos =======================");
            System.out.println("""
                    Tipos de Ingresso
                    1. Ingresso VIP
                    2. Ingresso Meia
                    =============================
                    0. Finalizar cadastro
                    """);
            System.out.print("Digite sua escolha: ");
            escolha = ler.nextInt();

            while (escolha < 0 || escolha > 2) {
                System.out.print("Opção inválida. Digite novamente: ");
                escolha = ler.nextInt();
            }

            if (escolha != 0) {
                System.out.print("Nome do evento: ");
                ler.nextLine();
                String nomeEvento = ler.nextLine();

                System.out.print("Preço base: ");
                double precoBase = ler.nextDouble();

                if (escolha == 1) {
                    System.out.print("Valor do camarote: ");
                    double valorCamarote = ler.nextDouble();

                    System.out.print("Tem open bar? (s/n): ");
                    ler.nextLine();
                    String resposta = ler.nextLine();

                    boolean temOpenBar = resposta.equalsIgnoreCase("s");

                    ingressos.add(new IngressoVIP(nomeEvento, precoBase, valorCamarote, temOpenBar));
                } else {
                    System.out.print("Documento comprobatório: ");
                    ler.nextLine();
                    String documento = ler.nextLine();

                    System.out.print("Percentual de desconto (ex: 0.5 para 50%): ");
                    double desconto = ler.nextDouble();

                    while (desconto < 0 || desconto > 1) {
                        System.out.print("Desconto inválido. Digite um valor entre 0 e 1: ");
                        desconto = ler.nextDouble();
                    }

                    ingressos.add(new IngressoMeia(nomeEvento, precoBase, documento, desconto));
                }
                System.out.println("Ingresso cadastrado!");
            }
        } while (escolha != 0);

        System.out.println("=================== Resumo dos Ingressos =================");
        // caso não seja cadastrado nenhum ingresso uso esse método para verificar se array está vazio
        if (ingressos.isEmpty()) {
            System.out.println("Nenhum ingresso cadastrado.");
        }
        for (Ingresso ingresso : ingressos) {
            System.out.println("Tipo: " + ingresso.getClass().getSimpleName());
            System.out.println("Evento: " + ingresso.getNomeEvento());
            System.out.println("Preço base: R$ " + ingresso.getPrecoBase());
            System.out.println("Preço final: R$" + ingresso.calcularPrecoFinal());
            System.out.println("==========================================================");
        }

        ler.close();
    }
}