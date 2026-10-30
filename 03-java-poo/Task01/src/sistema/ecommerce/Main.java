package sistema.ecommerce;

import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner ler = new Scanner(System.in);
        // para adicionar números com ponto ao scanner
        ler.useLocale(Locale.US);

        int opcao;

        do {
            System.out.println("===================== Sistema de E-Commerce =====================");
            System.out.println("""
                1. Produto Digital
                2. Produto Físico
                3. Produto Promocional
                ===============
                0. Sair
                """);
            System.out.print("Escolha um Número: ");
            opcao = ler.nextInt();

            while (opcao < 0 || opcao > 3) {
                System.out.println("Opção inválida. Tente novamente.");
                System.out.print("Escolha um Número: ");
                opcao = ler.nextInt();
            }

            if (opcao != 0) {
                Produto produto = null;

                System.out.print("Digite o nome do Produto: ");
                ler.nextLine();
                String nome = ler.nextLine();

                System.out.print("Digite o Preço Base do Produto (com ponto): ");
                double precoBase = ler.nextDouble();
                System.out.println("=================================================================");

                switch (opcao) {
                    case 1:
                        System.out.println("Seção Produto Digital");
                        System.out.print("Digite Tamanho em MB do Produto (com ponto): ");
                        double tamanhoProdutoMB = ler.nextDouble();
                        produto = new ProdutoDigital(nome, precoBase, tamanhoProdutoMB);
                        break;
                    case 2:
                        System.out.println("Seção Produto Físico");
                        System.out.print("Digite o Peso do Produto (com ponto): ");
                        double peso = ler.nextDouble();
                        produto = new ProdutoFisico(nome, precoBase, peso);
                        break;
                    case 3:
                        System.out.println("Seção Produto Promocional");
                        produto = new ProdutoPromocional(nome, precoBase);
                        break;
                }

                produto.exibirInformacoes();
                System.out.println("=================================================================");
            } else {
                System.out.println("Saindo...");
            }
        } while (opcao != 0);

        ler.close();
    }
}