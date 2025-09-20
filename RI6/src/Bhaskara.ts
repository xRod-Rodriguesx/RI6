import Calculo from "./Calculo";

export default class Bhaskara extends Calculo {
    public calcular(...coeficientes: number[]): string {
        if (coeficientes.length !== 3) {
            throw new Error("A fórmula de Bhaskara requer exatamente três coeficientes (a, b, c).");
        }
        const [a, b, c] = coeficientes;
        if (a === 0) {
            throw new Error("O coeficiente 'a' não pode ser zero para uma equação do segundo grau.");
        }

        const delta = (b ** 2) - 4 * a * c;

        if (delta < 0) {
            return "A equação não possui raízes reais.";
        }

        const x1 = (-b + Math.sqrt(delta)) / (2 * a);
        const x2 = (-b - Math.sqrt(delta)) / (2 * a);

        if (delta === 0) {
            return `A equação possui uma raiz real: x = ${x1.toFixed(2)}`;
        }

        return `As raízes da equação são x1 = ${x1.toFixed(2)} e x2 = ${x2.toFixed(2)}`;
    }
}