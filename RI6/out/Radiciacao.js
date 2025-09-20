"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var Calculo_1 = __importDefault(require("./Calculo"));
var Radiciacao = /** @class */ (function (_super) {
    __extends(Radiciacao, _super);
    function Radiciacao() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Radiciacao.prototype.calcular = function () {
        var numeros = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            numeros[_i] = arguments[_i];
        }
        if (numeros.length !== 2) {
            throw new Error("A operação de radiciação requer exatamente dois números (radicando e índice).");
        }
        if (numeros[0] < 0 && numeros[1] % 2 === 0) {
            throw new Error("Não é possível calcular a raiz de índice par para um número negativo no conjunto dos reais.");
        }
        return Math.pow(numeros[0], 1 / numeros[1]);
    };
    return Radiciacao;
}(Calculo_1.default));
exports.default = Radiciacao;
