import Calculo from "./calculo";

export default class Bhaskara extends Calculo {
    calcular(a: number, b: number, c: number = 0): number[] {
        const delta = b * b - 4 * a * c;

        if (delta < 0) throw new Error("não há raízes reais");

        const x1 = (-b + Math.sqrt(delta)) / (2 * a);
        const x2 = (-b - Math.sqrt(delta)) / (2 * a);

        return x1 !== x2 ? [x1, x2] : [x1];
    }
}