import Calculo from "./Calculo";

export default class Divisao extends Calculo {
    public calcular(...numeros: number[]): number {
        if (numeros.length !== 2) {
            throw new Error("A operação de divisão requer exatamente dois números.");
        }
        if (numeros[1] === 0) {
            throw new Error("Divisão por zero não é permitida.");
        }
        return numeros[0] / numeros[1];
    }
}