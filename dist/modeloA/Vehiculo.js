import { HojaRuta } from "../modeloA/HojaRuta.js";
export class Vehiculo {
    constructor(patente, marca, modelo) {
        this._hojasDeRuta = []; //relacion de 1 a * bidireccional
        this._patente = patente;
        this._marca = marca;
        this._modelo = modelo;
    }
    //getter y setters
    get patente() {
        return this._patente;
    }
    set patente(value) {
        if (!value || value.trim().length < 6) {
            throw new Error("La patente debe tener al menos 6 caracteres.");
        }
        this._patente = value.toUpperCase();
    }
    get marca() {
        return this._marca;
    }
    set marca(value) {
        if (!value || value.trim() === "") {
            throw new Error("La marca no puede estar vacía.");
        }
        this._marca = value;
    }
    get modelo() {
        return this._modelo;
    }
    set modelo(value) {
        if (!value || value.trim() === "") {
            throw new Error("El modelo no puede estar vacío.");
        }
        this._modelo = value;
    }
    //vinculacion de vheiculo con hojas de ruta.
    agregarHojaRuta(hoja) {
        if (this._hojasDeRuta.includes(hoja)) {
            throw new Error(`La hoja de ruta ${hoja.numero} ya está asignada a este vehículo.`);
        }
        this._hojasDeRuta.push(hoja);
        hoja.setVehiculo(this);
    }
    get hojasRuta() {
        return [...this._hojasDeRuta]; // se devuelve una copia para no mutar desde afuera
    }
    //2 Codifique en la clase Vehiculo una función
    //que retorne el total de kilómetros recorridos por el vehículo para un rango de fechas determinado. 
    // Reutilice el método del punto anterior.
    //                                 20/7             30/7
    calcularTotalKilometrosRecorridos(fechaDesde, fechaHasta) {
        if (!(fechaDesde instanceof Date) || isNaN(fechaDesde.getTime())) {
            throw new Error("La fecha desde no es válida.");
        }
        if (!(fechaHasta instanceof Date) || isNaN(fechaHasta.getTime())) {
            throw new Error("La fecha hasta no es válida.");
        }
        if (fechaDesde > fechaHasta) {
            throw new Error("La fecha desde no puede ser mayor que la fecha hasta.");
        }
        let totalRecorrido = 0;
        this._hojasDeRuta.forEach(hojaRuta => {
            if (hojaRuta.fecha >= fechaDesde && hojaRuta.fecha <= fechaHasta) {
                totalRecorrido += hojaRuta.calcularTotalKilometros();
            }
        });
        return totalRecorrido;
    }
}
//# sourceMappingURL=Vehiculo.js.map