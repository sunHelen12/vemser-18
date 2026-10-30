package conta.bancaria;

import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner ler = new Scanner(System.in);
        ler.useLocale(Locale.US);

        int escolha;

        do {
            System.out.println("==================== Sistema Bancário =======================");
            System.out.println("""
                    Tipos de Conta
                    1. Conta Corrente
                    2. Conta Poupança
                    =============================
                    0. Sair
                    """);
            System.out.print("Digite sua escolha: ");
            escolha = ler.nextInt();

            while (escolha < 0 || escolha > 2) {
                System.out.print("Opção inválida. Digite novamente: ");
                escolha = ler.nextInt();
            }

            if (escolha != 0) {

                System.out.print("Titular: ");
                ler.nextLine();
                String titular = ler.nextLine();

                System.out.print("Número da Conta (5 dígitos): ");
                int numeroConta = ler.nextInt();

                ContaBancaria contaUsuario;

                if (escolha == 1) {
                    System.out.println("==================== Conta Corrente =======================");
                    contaUsuario = new ContaCorrente(titular, numeroConta);
                } else {
                    System.out.println("==================== Conta Poupança =======================");
                    contaUsuario = new ContaPoupanca(titular, numeroConta);
                }

                // chamo as operações disponíveis no método estático para cada subclasse de ContaBancaria
                operacoes(ler, contaUsuario);
            }
        } while (escolha != 0);

        ler.close();
    }

    // metodo estático para conseguir chamar as operações disponíveis no metodo main que também é estático
    public static void operacoes(Scanner ler, ContaBancaria contaUsuario) {
        int escolhaOperacao;

        do {
            System.out.println("""
                    Operações:  
                    1. Consultar saldo
                    2. Depositar
                    3. Sacar
                    4. Render Rendimento(Apenas para Conta Poupança)
                    ==================================
                    0. Sair
                    """);
            System.out.print("Digite uma opção: ");
            escolhaOperacao = ler.nextInt();

            switch (escolhaOperacao) {
                case 1:
                    System.out.println("Saldo: " + contaUsuario.getSaldo());
                    break;
                case 2:
                    System.out.print("Depositar: ");
                    double valorDeposito = ler.nextDouble();
                    contaUsuario.depositar(valorDeposito);
                    break;
                case 3:
                    System.out.print("Sacar: ");
                    double valorSaque = ler.nextDouble();
                    contaUsuario.sacar(valorSaque);
                    break;
                case 4:
                    // se meu objeto for instaciado da subclasse poupança
                    if (contaUsuario instanceof ContaPoupanca contaPoupanca) {
                        System.out.print("Digite Taxa de rendimento em %: ");
                        double taxaRendimento = ler.nextDouble();
                        contaPoupanca.renderRendimento(taxaRendimento /100);
                    }else {
                        System.out.println("Operação não permitida para essa conta.");
                    }
                    break;
                case 0:
                    System.out.println("Voltando ao menu principal...");
                    break;
                default:
                    System.out.println("Opção inválida.");
            }
        } while (escolhaOperacao != 0);
    }
}