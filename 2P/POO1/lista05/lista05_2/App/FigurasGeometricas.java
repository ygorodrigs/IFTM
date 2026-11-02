packstage App;

import java.util.Scanner;

public class FigurasGeometricas {
    private double lado;
    private double base;
    private double altura;
    private double xc;
    private double yc;
    private double raio;

    public FigurasGeometricas (double lado) {
        this.lado = lado;
    }

    public FigurasGeometricas (double base, double altura) {
        this.base = base;
        this.altura = altura;
    }

    public FigurasGeometricas (double xc, double yc, double raio) {
        this.xc = xc;
        this.yc = yc;
        this.raio = raio;
    }

    public double areaQuadrado() {
        return lado*lado;
    }

    public double areaTriangulo() {
        return (base*altura)/2;
    }

    public double areaCirculo() {
        return Math.PI*Math.pow(raio, 2);
    }

    public String exibeQuadrado () {
        return "Área do quadrado: " + areaQuadrado();
    }

    public String exibeTriangulo () {
        return "Área do triângulo: " + areaTriangulo();
    }

    public String exibeCirculo () {
        return "Área do círculo: " + areaCirculo();
    }
}