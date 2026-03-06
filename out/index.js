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
const readline = __importStar(require("readline"));
const soma_1 = __importDefault(require("./operacoes/soma"));
const multiplicacao_1 = __importDefault(require("./operacoes/multiplicacao"));
const subtracao_1 = __importDefault(require("./operacoes/subtracao"));
const divisao_1 = __importDefault(require("./operacoes/divisao"));
const potenciacao_1 = __importDefault(require("./operacoes/potenciacao"));
const radiciacao_1 = __importDefault(require("./operacoes/radiciacao"));
const bhaskara_1 = __importDefault(require("./operacoes/bhaskara"));
let leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
let iniciar = () => {
    let calculo;
    leitor.question(`Informe os números e a operação desejada nesse formato: (<operacao> <número1> <número2>)\nOperações possíveis: (soma, multiplicação, subtração, divisão, potenciação, radiciação, bhaskara)\n`, (valor) => {
        let instrucoes = valor.split(" ");
        let operacao = instrucoes[0];
        console.log(`estas foram suas instruções: ${instrucoes}`);
        switch (operacao) {
            case 'soma': {
                let num1 = Number(instrucoes[1]);
                let num2 = Number(instrucoes[2]);
                calculo = new soma_1.default();
                console.log(`O resultado da soma é: ${calculo.calcular(num1, num2)}`);
                break;
            }
            case 'multiplicação': {
                let num1 = Number(instrucoes[1]);
                let num2 = Number(instrucoes[2]);
                calculo = new multiplicacao_1.default();
                console.log(`O resultado da multiplicação é: ${calculo.calcular(num1, num2)}`);
                break;
            }
            case 'subtração': {
                let num1 = Number(instrucoes[1]);
                let num2 = Number(instrucoes[2]);
                calculo = new subtracao_1.default();
                console.log(`O resultado da subtração é: ${calculo.calcular(num1, num2)}`);
                break;
            }
            case 'divisão': {
                let num1 = Number(instrucoes[1]);
                let num2 = Number(instrucoes[2]);
                calculo = new divisao_1.default();
                console.log(`O resultado da divisão é: ${calculo.calcular(num1, num2)}`);
                break;
            }
            case 'potenciação': {
                let num1 = Number(instrucoes[1]);
                let num2 = Number(instrucoes[2]);
                calculo = new potenciacao_1.default();
                console.log(`O resultado da potenciação é: ${calculo.calcular(num1, num2)}`);
                break;
            }
            case 'radiciação': {
                let num1 = Number(instrucoes[1]);
                let num2 = Number(instrucoes[2]);
                calculo = new radiciacao_1.default();
                console.log(`O resultado da radiciação é: ${calculo.calcular(num1, num2)}`);
                break;
            }
            case 'bhaskara': {
                let a = Number(instrucoes[1]);
                let b = Number(instrucoes[2]);
                let c = Number(instrucoes[3]);
                try {
                    const bhaskara = new bhaskara_1.default();
                    const raizes = bhaskara.calcular(a, b, c);
                    if (raizes.length === 1) {
                        console.log(`Raiz dupla: x = ${raizes[0]}`);
                    }
                    else {
                        console.log(`x1 = ${raizes[0]}, x2 = ${raizes[1]}`);
                    }
                }
                catch (e) {
                    console.log(`Erro: ${e.message}`);
                }
                break;
            }
            default:
                console.log(`Operação "${operacao}" não reconhecida.`);
        }
        leitor.close();
    });
};
iniciar();
