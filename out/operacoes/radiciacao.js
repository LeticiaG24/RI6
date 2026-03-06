"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const calculo_1 = __importDefault(require("./calculo"));
class Radiciacao extends calculo_1.default {
    calcular(a, b) {
        return Math.pow(a, (1 / b));
    }
}
exports.default = Radiciacao;
