import Calculo from "./calculo";

export default class Radiciacao extends Calculo {
    public calcular(a: number, b: number): number {
        return a ** (1/b);
    }
}