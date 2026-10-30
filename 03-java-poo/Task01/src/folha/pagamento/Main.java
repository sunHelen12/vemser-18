package folha.pagamento;

import java.util.ArrayList;
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner ler = new Scanner(System.in);
        // para eu conseguir adicionar números com ponto
        ler.useLocale(Locale.US);

        System.out.println("===================== Gestão de Frota  ===================== ");

        ArrayList<Veiculo> veiculos = new ArrayList<>();

        System.out.print("Quantidade de Veículos que Você Deseja Cadastrar: ");
        int quantidade = ler.nextInt();

        for (int i = 0; i < quantidade; i++){
            System.out.println("================================================================= ");
            System.out.println((i + 1) + "°" + " Veículo" );
            System.out.println("""
                    Insira o Número Referente ao Tipo de Veículo que Deseja: 
                    1. Carro
                    2. Caminhão
                    """);
            System.out.print("Digite: ");
            int tipo = ler.nextInt();

            while (tipo != 1 && tipo != 2) {
                System.out.print("Opção Inválida! Digite Novamente: ");
                tipo = ler.nextInt();
            }

            System.out.println("================================= Informação do Veículo ================================");
            System.out.print("Marca: ");
            ler.nextLine();
            String marca = ler.nextLine();

            System.out.print("Modelo: ");
            String modelo = ler.nextLine();

            System.out.print("Ano de Fabricação: ");
            int anoFabricacao = ler.nextInt();

            System.out.print("Preço Base: ");
            double precoBase = ler.nextDouble();

            if (tipo == 1){
                System.out.print("Quantidade de Portas: ");
                int quantidadePortas = ler.nextInt();

                boolean temArCondicionado = false;

                System.out.print("Tem Ar-Condicionado (s/n): ");
                ler.nextLine();
                String temAr = ler.nextLine();

                if (temAr.equalsIgnoreCase("s")){
                    temArCondicionado = true;
                }

                veiculos.add(new Carro(marca, modelo, anoFabricacao, precoBase, quantidadePortas, temArCondicionado));

            } else if (tipo == 2){
                System.out.print("Capacidade de Carga (Toneladas): ");
                double capacidadeCargaToneladas = ler.nextDouble();
                System.out.print("Quantidade de Eixos: ");
                int quantidadeEixos = ler.nextInt();

                veiculos.add(new Caminhao(marca, modelo, anoFabricacao, precoBase, capacidadeCargaToneladas, quantidadeEixos));

            }

        }

        System.out.println("================================================================= ");
        for (Veiculo v : veiculos) {
            v.exibirInformacoes();
            double imposto = v.calcularImposto();
            System.out.println("Imposto: " + imposto + (imposto == 0.0 ? " (isento)" : ""));
            System.out.println("================================================================= ");
        }

        ler.close();
    }
}