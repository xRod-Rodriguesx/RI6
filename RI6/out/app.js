"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var readline = __importStar(require("readline"));
var Soma_1 = __importDefault(require("./Soma"));
var Subtracao_1 = __importDefault(require("./Subtracao"));
var Divisao_1 = __importDefault(require("./Divisao"));
var Potenciacao_1 = __importDefault(require("./Potenciacao"));
var Radiciacao_1 = __importDefault(require("./Radiciacao"));
var Bhaskara_1 = __importDefault(require("./Bhaskara"));
var Multiplicacao_1 = __importDefault(require("./Multiplicacao"));
var leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
function iniciarCalculadora() {
    console.log("\n    ================================================\n    Calculadora CLI\n    ================================================\n    Opera\u00E7\u00F5es dispon\u00EDveis:\n    \n    B\u00E1sicas (formato: numero1 numero2 operacao):\n    - somar\n    - subtrair\n    - multiplicar\n    - dividir\n    - potencia\n    - raiz\n    \n    Fun\u00E7\u00E3o do Segundo Grau (formato: a b c bhaskara):\n    - bhaskara\n    \n    Para sair, digite 'sair'.\n    ================================================\n    ");
    leitor.question('Digite sua operação e números: ', function (input) {
        var instrucoes = input.trim().split(' ');
        var operacao = instrucoes[instrucoes.length - 1].toLowerCase();
        if (operacao === 'sair') {
            leitor.close();
            return;
        }
        var calculo;
        try {
            var numeros = instrucoes.slice(0, -1).map(Number);
            if (numeros.some(isNaN)) {
                throw new Error("Entrada numérica inválida.");
            }
            switch (operacao) {
                case 'somar':
                    calculo = new Soma_1.default();
                    break;
                case 'subtrair':
                    calculo = new Subtracao_1.default();
                    break;
                case 'multiplicar':
                    calculo = new Multiplicacao_1.default();
                    break;
                case 'dividir':
                    calculo = new Divisao_1.default();
                    break;
                case 'potencia':
                    calculo = new Potenciacao_1.default();
                    break;
                case 'raiz':
                    calculo = new Radiciacao_1.default();
                    break;
                case 'bhaskara':
                    calculo = new Bhaskara_1.default();
                    break;
                default:
                    console.log('Operação inválida. Tente novamente.\n');
                    iniciarCalculadora();
                    return;
            }
            var resultado = calculo.calcular.apply(calculo, numeros);
            console.log("\nO resultado da opera\u00E7\u00E3o \u00E9: ".concat(resultado, "\n"));
        }
        catch (error) {
            console.error("\nErro: ".concat(error.message, "\n"));
        }
        iniciarCalculadora();
    });
}
iniciarCalculadora();
