import Calculo from "./Calculo";

export default class Potenciacao extends Calculo {
    public calcular(...numeros: number[]): number {
        if (numeros.length !== 2) {
            throw new Error("A operação de potenciação requer exatamente dois números (base e expoente).");
        }
        return Math.pow(numeros[0], numeros[1]);
    }
}