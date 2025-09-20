import Calculo from "./Calculo";

export default class Subtracao extends Calculo {
    public calcular(...numeros: number[]): number {
        if (numeros.length !== 2) {
            throw new Error("A operação de subtração requer exatamente dois números.");
        }
        return numeros[0] - numeros[1];
    }
}