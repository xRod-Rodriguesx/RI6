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
var Bhaskara = /** @class */ (function (_super) {
    __extends(Bhaskara, _super);
    function Bhaskara() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Bhaskara.prototype.calcular = function () {
        var coeficientes = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            coeficientes[_i] = arguments[_i];
        }
        if (coeficientes.length !== 3) {
            throw new Error("A fórmula de Bhaskara requer exatamente três coeficientes (a, b, c).");
        }
        var a = coeficientes[0], b = coeficientes[1], c = coeficientes[2];
        if (a === 0) {
            throw new Error("O coeficiente 'a' não pode ser zero para uma equação do segundo grau.");
        }
        var delta = (Math.pow(b, 2)) - 4 * a * c;
        if (delta < 0) {
            return "A equação não possui raízes reais.";
        }
        var x1 = (-b + Math.sqrt(delta)) / (2 * a);
        var x2 = (-b - Math.sqrt(delta)) / (2 * a);
        if (delta === 0) {
            return "A equa\u00E7\u00E3o possui uma raiz real: x = ".concat(x1.toFixed(2));
        }
        return "As ra\u00EDzes da equa\u00E7\u00E3o s\u00E3o x1 = ".concat(x1.toFixed(2), " e x2 = ").concat(x2.toFixed(2));
    };
    return Bhaskara;
}(Calculo_1.default));
exports.default = Bhaskara;
