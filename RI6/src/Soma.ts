import Calculo from "./Calculo";

export default class Soma extends Calculo {
    public calcular(...numeros: number[]): number {
        if (numeros.length !== 2) {
            throw new Error("A operação de soma requer exatamente dois números.");
        }
        return numeros[0] + numeros[1];
    }
}