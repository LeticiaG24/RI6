import Calculo from "./calculo";

export default class Soma extends Calculo {
    public calcular(a: number, b: number): number {
        return a + b;
    }
}