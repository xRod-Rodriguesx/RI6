import Calculo from "./Calculo";

export default class Multiplicacao extends Calculo {
    public calcular(...numeros: number[]): number {
        if (numeros.length !== 2) {
            throw new Error("A operação de multiplicação requer exatamente dois números.");
        }
        return numeros[0] * numeros[1];
    }
}