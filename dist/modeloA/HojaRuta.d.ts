import { Detalle } from "../modeloA/Detalle.js";
import { Vehiculo } from "../modeloA/Vehiculo.js";
export declare class HojaRuta {
    private _numero;
    private _fecha;
    private _vehiculo;
    private _detalles;
    constructor(numero: number, fecha: Date);
    get numero(): number;
    set numero(value: number);
    get fecha(): Date;
    set fecha(value: Date);
    get vehiculo(): Vehiculo | null;
    setVehiculo(vehiculo: Vehiculo): void;
    get detalles(): Detalle[];
    agregarDetalle(detalle: Detalle): void;
    calcularTotalKilometros(): number;
}
//# sourceMappingURL=HojaRuta.d.ts.map