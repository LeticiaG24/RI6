import * as readline from 'readline';
import Soma from "./operacoes/soma";
import Multiplicacao from "./operacoes/multiplicacao";
import Subtracao from "./operacoes/subtracao";
import Divisao from "./operacoes/divisao";
import Potenciacao from "./operacoes/potenciacao";
import Radiciacao from "./operacoes/radiciacao";
import Bhaskara from './operacoes/bhaskara';
import Calculo from "./operacoes/calculo";

let leitor = readline.createInterface({
        input: process.stdin,
        output: process.stdout
});

let iniciar = () => {
    let calculo: Calculo;
    leitor.question(`Informe os números e a operação desejada nesse formato: (<operacao> <número1> <número2>)\nOperações possíveis: (soma, multiplicação, subtração, divisão, potenciação, radiciação, bhaskara)\n`, (valor) => {
        let instrucoes = valor.split(" ");
        let operacao = instrucoes[0];

        console.log(`estas foram suas instruções: ${instrucoes}`);

        switch (operacao) {
            case 'soma': {
                let num1 = Number(instrucoes[1]);
                let num2 = Number(instrucoes[2]);
                calculo = new Soma();
                console.log(`O resultado da soma é: ${calculo.calcular(num1, num2)}`);
                break;
            }
            case 'multiplicação': {
                let num1 = Number(instrucoes[1]);
                let num2 = Number(instrucoes[2]);
                calculo = new Multiplicacao();
                console.log(`O resultado da multiplicação é: ${calculo.calcular(num1, num2)}`);
                break;
            }
            case 'subtração': {
                let num1 = Number(instrucoes[1]);
                let num2 = Number(instrucoes[2]);
                calculo = new Subtracao();
                console.log(`O resultado da subtração é: ${calculo.calcular(num1, num2)}`);
                break;
            }
            case 'divisão': {
                let num1 = Number(instrucoes[1]);
                let num2 = Number(instrucoes[2]);
                calculo = new Divisao();
                console.log(`O resultado da divisão é: ${calculo.calcular(num1, num2)}`);
                break;
            }
            case 'potenciação': {
                let num1 = Number(instrucoes[1]);
                let num2 = Number(instrucoes[2]);
                calculo = new Potenciacao();
                console.log(`O resultado da potenciação é: ${calculo.calcular(num1, num2)}`);
                break;
            }
            case 'radiciação': {
                let num1 = Number(instrucoes[1]);
                let num2 = Number(instrucoes[2]);
                calculo = new Radiciacao();
                console.log(`O resultado da radiciação é: ${calculo.calcular(num1, num2)}`);
                break;
            }

            case 'bhaskara': {
                let a = Number(instrucoes[1]);
                let b = Number(instrucoes[2]);
                let c = Number(instrucoes[3]);
                try {
                    const bhaskara = new Bhaskara();
                    const raizes = bhaskara.calcular(a, b, c);
                    if (raizes.length === 1) {
                        console.log(`Raiz dupla: x = ${raizes[0]}`);
                    } else {
                        console.log(`x1 = ${raizes[0]}, x2 = ${raizes[1]}`);
                    }
                } catch (e: any) {
                    console.log(`Erro: ${e.message}`);
                }
                break;
            }
            default:
                console.log(`Operação "${operacao}" não reconhecida.`);
        }

        leitor.close();
    });
}

iniciar();