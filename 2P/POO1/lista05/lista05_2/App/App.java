package App;

import java.util.Scanner;

public class App {
    private static Scanner s = new Scanner(System.in);

    public static void main(String[] args) {
        menu();
    }

    public static void menu() {
        int op = 0;

        do {
            System.out.println("\nFIGURA");
            System.out.println("1- Círculo");
            System.out.println("2- Triângulo");
            System.out.println("3- Quadrado");
            System.out.println("4- SAIR");
            System.out.print("DIGITE A OPÇÃO: ");
            op = s.nextInt();

            if (op >= 1 && op <= 3) {
                FigurasGeometricas figura = le(op);
                
                submenu(figura, op);
            } else if (op != 4) {
                System.out.println("Opção inválida!");
            }

        } while (op != 4);

        System.out.println("Programa encerrado!");
    }

    public static FigurasGeometricas le(int opcao) {
        switch (opcao) {
            case 1:
                System.out.print("Digite o centro X do círculo: ");
                double xc = s.nextDouble();
                System.out.print("Digite o centro Y do círculo: ");
                double yc = s.nextDouble();
                System.out.print("Digite o raio do círculo: ");
                double raio = s.nextDouble();
                return new FigurasGeometricas(xc, yc, raio);

            case 2:
                System.out.print("Digite a base do triângulo: ");
                double base = s.nextDouble();
                System.out.print("Digite a altura do triângulo: ");
                double altura = s.nextDouble();
                return new FigurasGeometricas(base, altura);

            case 3:
                System.out.print("Digite o lado do quadrado: ");
                double lado = s.nextDouble();
                return new FigurasGeometricas(lado);

            default:
                return null;
        }
    }

    private static void submenu(FigurasGeometricas figura, int tipoFigura) {
        int subOp = 0;
        do {
            System.out.println("\nAÇÕES");
            System.out.println("1- Exibir Dados");
            System.out.println("2- Área");
            System.out.println("3- Voltar");
            System.out.print("DIGITE A OPÇÃO: ");
            subOp = s.nextInt();

            switch (subOp) {
                case 1:
                    if (tipoFigura == 1) System.out.println(figura.exibeCirculo());
                    else if (tipoFigura == 2) System.out.println(figura.exibeTriangulo());
                    else if (tipoFigura == 3) System.out.println(figura.exibeQuadrado());
                    break;
                case 2:
                    if (tipoFigura == 1) System.out.println("Área: " + figura.areaCirculo());
                    else if (tipoFigura == 2) System.out.println("Área: " + figura.areaTriangulo());
                    else if (tipoFigura == 3) System.out.println("Área: " + figura.areaQuadrado());
                    break;
                case 3:
                    System.out.println("Voltando ao menu principal...");
                    break;
                default:
                    System.out.println("Opção inválida!");
            }
        } while (subOp != 3);
    }
}