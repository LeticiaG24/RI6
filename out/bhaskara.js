"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const calculo_1 = __importDefault(require("./calculo"));
class Bhaskara extends calculo_1.default {
    calcular(a, b, c = 0) {
        const delta = b * b - 4 * a * c;
        if (delta < 0)
            throw new Error("não há raízes reais");
        const x1 = (-b + Math.sqrt(delta)) / (2 * a);
        const x2 = (-b - Math.sqrt(delta)) / (2 * a);
        return x1 !== x2 ? [x1, x2] : [x1];
    }
}
exports.default = Bhaskara;
