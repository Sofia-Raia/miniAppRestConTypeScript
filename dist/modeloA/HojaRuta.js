import { Detalle } from "../modeloA/Detalle.js";
import { Vehiculo } from "../modeloA/Vehiculo.js";
export class HojaRuta {
    constructor(numero, fecha) {
        this._vehiculo = null; //* a 1 Bidireccional
        this._detalles = []; //1 a * Bidireccional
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
    get numero() {
        return this._numero;
    }
    set numero(value) {
        if (value <= 0) {
            throw new Error("El número de la hoja de ruta debe ser mayor a 0.");
        }
        this._numero = value;
    }
    get fecha() {
        return this._fecha;
    }
    set fecha(value) {
        if (!(value instanceof Date) || isNaN(value.getTime())) {
            throw new Error("La fecha no es válida.");
        }
        this._fecha = value;
    }
    get vehiculo() {
        return this._vehiculo;
    }
    setVehiculo(vehiculo) {
        if (this._vehiculo !== null && this._vehiculo !== vehiculo) {
            throw new Error("Esta hoja de ruta ya pertenece a otro vehículo.");
        }
        this._vehiculo = vehiculo;
    }
    get detalles() {
        return [...this._detalles]; // copia defensiva
    }
    agregarDetalle(detalle) {
        if (this._detalles.includes(detalle)) {
            throw new Error("Este detalle ya está asignado a la hoja de ruta.");
        }
        this._detalles.push(detalle);
        detalle.setHojaDeRuta(this); // relación bidireccional
    }
    //punto 1
    calcularTotalKilometros() {
        let totalKilometros = 0;
        this.detalles.forEach(detalle => {
            totalKilometros += detalle.kmRegreso - detalle.kmSalida;
        });
        return totalKilometros;
    }
}
//# sourceMappingURL=HojaRuta.js.map