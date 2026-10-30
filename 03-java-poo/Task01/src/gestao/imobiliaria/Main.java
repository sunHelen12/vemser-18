package gestao.imobiliaria;

import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner ler = new Scanner(System.in);
        ler.useLocale(Locale.US);

        Imovel[] portfolio = new Imovel[2];

        for (int i = 0; i < portfolio.length; i++) {
            System.out.println("===== Imóvel " + (i + 1) + " =====");
            System.out.print("""
                Tipos: 
                1. Apartamento
                2. Casa
                """);
            System.out.print("Escolha um tipo: ");
            int tipo = ler.nextInt();

            while (tipo != 1 && tipo != 2) {
                System.out.print("Opção inválida. Tente de Novo: ");
                tipo = ler.nextInt();
            }

            System.out.print("Endereço: ");
            ler.nextLine();
            String endereco = ler.nextLine();

            System.out.print("Área total: ");
            double area = ler.nextDouble();

            System.out.print("Valor base do aluguel: ");
            double aluguel = ler.nextDouble();

            if (tipo == 1) {
                System.out.print("Número do andar: ");
                int andar = ler.nextInt();

                System.out.print("Valor do condomínio: ");
                double condominio = ler.nextDouble();

                portfolio[i] = new Apartamento(endereco, area, aluguel, andar, condominio);
            } else {
                System.out.print("Tamanho do quintal: ");
                double quintal = ler.nextDouble();

                System.out.print("Possui piscina? (s/n): ");
                ler.nextLine();
                String resposta = ler.nextLine();

                boolean piscina = resposta.equalsIgnoreCase("s");

                portfolio[i] = new Casa(endereco, area, aluguel, quintal, piscina);
            }
        }

        System.out.println("=================== Portfólio =================");
        for (int i = 0; i < portfolio.length; i++) {
            System.out.println("Endereço: " + portfolio[i].getEndereco());
            System.out.println("Valor total da locação: R$ " + portfolio[i].calcularValorTotalLocacao());
            System.out.println("========================");
        }

        ler.close();
    }
}