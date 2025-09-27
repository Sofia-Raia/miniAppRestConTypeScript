import { HojaRuta } from "../modeloA/HojaRuta.js";
export declare class Detalle {
    private _kmSalida;
    private _kmRegreso;
    private _horaSalida;
    private _horaRegreso;
    private _minutoSalida;
    private _minutoRegreso;
    private _hojaDeRuta;
    constructor(kmSalida: number, kmRegreso: number, horaSalida: number, horaRegreso: number, minutoSalida: number, minutoRegreso: number);
    get kmSalida(): number;
    set kmSalida(value: number);
    get kmRegreso(): number;
    set kmRegreso(value: number);
    get horaSalida(): number;
    set horaSalida(value: number);
    get horaRegreso(): number;
    set horaRegreso(value: number);
    get minutoSalida(): number;
    set minutoSalida(value: number);
    get minutoRegreso(): number;
    set minutoRegreso(value: number);
    get hojaDeRuta(): HojaRuta | null;
    setHojaDeRuta(hoja: HojaRuta): void;
}
//# sourceMappingURL=Detalle.d.ts.map