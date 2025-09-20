import Calculo from "./Calculo";

export default class Radiciacao extends Calculo {
    public calcular(...numeros: number[]): number {
        if (numeros.length !== 2) {
            throw new Error("A operação de radiciação requer exatamente dois números (radicando e índice).");
        }
        if (numeros[0] < 0 && numeros[1] % 2 === 0) {
            throw new Error("Não é possível calcular a raiz de índice par para um número negativo no conjunto dos reais.");
        }
        return Math.pow(numeros[0], 1 / numeros[1]);
    }
}