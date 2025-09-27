import { Detalle } from "../modeloA/Detalle.js";
import { Vehiculo } from "../modeloA/Vehiculo.js";

export class HojaRuta {
    private _numero: number;
    private _fecha: Date;
    private _vehiculo: Vehiculo | null = null; //* a 1 Bidireccional
    private _detalles: Detalle[] = []; //1 a * Bidireccional

    constructor(numero: number, fecha: Date) {
        if (numero <= 0) {
            throw new Error("El número de la hoja de ruta debe ser mayor a 0.");
        }
        if (!(fecha instanceof Date) || isNaN(fecha.getTime())) {
            throw new Error("La fecha no es válida.");
        }

        this._numero = numero;
        this._fecha = fecha;
    }

    // Getters y Setters
    get numero(): number {
        return this._numero;
    }

    set numero(value: number) {
        if (value <= 0) {
            throw new Error("El número de la hoja de ruta debe ser mayor a 0.");
        }
        this._numero = value;
    }

    get fecha(): Date {
        return this._fecha;
    }

    set fecha(value: Date) {
        if (!(value instanceof Date) || isNaN(value.getTime())) {
            throw new Error("La fecha no es válida.");
        }
        this._fecha = value;
    }

    get vehiculo(): Vehiculo | null {
        return this._vehiculo;
    }

    setVehiculo(vehiculo: Vehiculo) {
        if (this._vehiculo !== null && this._vehiculo !== vehiculo) {
            throw new Error("Esta hoja de ruta ya pertenece a otro vehículo.");
        }
        this._vehiculo = vehiculo;
    }

    get detalles(): Detalle[] {
        return [...this._detalles]; // copia defensiva
    }

    agregarDetalle(detalle: Detalle) {
        if (this._detalles.includes(detalle)) {
            throw new Error("Este detalle ya está asignado a la hoja de ruta.");
        }
        this._detalles.push(detalle);
        detalle.setHojaDeRuta(this); // relación bidireccional
    }
//punto 1
    calcularTotalKilometros(){
        let totalKilometros: number=0;
        this.detalles.forEach(detalle => {
            totalKilometros += detalle.kmRegreso - detalle.kmSalida ;
            
        });
        return totalKilometros;
    }
}