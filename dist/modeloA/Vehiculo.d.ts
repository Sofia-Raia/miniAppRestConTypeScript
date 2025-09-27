import { HojaRuta } from "../modeloA/HojaRuta.js";
export declare class Vehiculo {
    private _patente;
    private _marca;
    private _modelo;
    private _hojasDeRuta;
    constructor(patente: string, marca: string, modelo: string);
    get patente(): string;
    set patente(value: string);
    get marca(): string;
    set marca(value: string);
    get modelo(): string;
    set modelo(value: string);
    agregarHojaRuta(hoja: HojaRuta): void;
    get hojasRuta(): HojaRuta[];
    calcularTotalKilometrosRecorridos(fechaDesde: Date, fechaHasta: Date): number;
}
//# sourceMappingURL=Vehiculo.d.ts.map