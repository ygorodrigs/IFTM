package App;

public class FigurasGeometricas {
    private double lado;
    private double base;
    private double altura;
    private double xc;
    private double yc;
    private double raio;

    // Construtor para Quadrado
    public FigurasGeometricas(double lado) {
        this.lado = lado;
    }

    // Construtor para Triângulo
    public FigurasGeometricas(double base, double altura) {
        this.base = base;
        this.altura = altura;
    }

    // Construtor para Círculo
    public FigurasGeometricas(double xc, double yc, double raio) {
        this.xc = xc;
        this.yc = yc;
        this.raio = raio;
    }

    public double areaQuadrado() {
        return lado * lado;
    }

    public double areaTriangulo() {
        return (base * altura) / 2.0;
    }

    public double areaCirculo() {
        return Math.PI * Math.pow(raio, 2);
    }

    public String exibeQuadrado() {
        return "Quadrado [ Lado: " + lado + " ]";
    }

    public String exibeTriangulo() {
        return "Triângulo [ Base: " + base + " | Altura: " + altura + " ]";
    }

    public String exibeCirculo() {
        return "Círculo [ Centro: (" + xc + ", " + yc + ") | Raio: " + raio + " ]";
    }
}