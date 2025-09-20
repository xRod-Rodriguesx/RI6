import * as readline from 'readline';
import Calculo from './Calculo';
import Soma from './Soma';
import Subtracao from './Subtracao';
import Divisao from './Divisao';
import Potenciacao from './Potenciacao';
import Radiciacao from './Radiciacao';
import Bhaskara from './Bhaskara';
import Multiplicacao from './Multiplicacao';

const leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function iniciarCalculadora() {
    console.log(`
    ================================================
    Calculadora CLI
    ================================================
    Operações disponíveis:
    
    Básicas (formato: numero1 numero2 operacao):
    - somar
    - subtrair
    - multiplicar
    - dividir
    - potencia
    - raiz
    
    Função do Segundo Grau (formato: a b c bhaskara):
    - bhaskara
    
    Para sair, digite 'sair'.
    ================================================
    `);

    leitor.question('Digite sua operação e números: ', (input) => {
        const instrucoes = input.trim().split(' ');
        const operacao = instrucoes[instrucoes.length - 1].toLowerCase();

        if (operacao === 'sair') {
            leitor.close();
            return;
        }

        let calculo: Calculo;
        
        try {
            const numeros = instrucoes.slice(0, -1).map(Number);
            if (numeros.some(isNaN)) {
                throw new Error("Entrada numérica inválida.");
            }

            switch (operacao) {
                case 'somar':
                    calculo = new Soma();
                    break;
                case 'subtrair':
                    calculo = new Subtracao();
                    break;
                case 'multiplicar':
                    calculo = new Multiplicacao();
                    break;
                case 'dividir':
                    calculo = new Divisao();
                    break;
                case 'potencia':
                    calculo = new Potenciacao();
                    break;
                case 'raiz':
                    calculo = new Radiciacao();
                    break;
                case 'bhaskara':
                    calculo = new Bhaskara();
                    break;
                default:
                    console.log('Operação inválida. Tente novamente.\n');
                    iniciarCalculadora();
                    return;
            }

            const resultado = calculo.calcular(...numeros);
            console.log(`\nO resultado da operação é: ${resultado}\n`);

        } catch (error: any) {
            console.error(`\nErro: ${error.message}\n`);
        }

        iniciarCalculadora();
    });
}

iniciarCalculadora();