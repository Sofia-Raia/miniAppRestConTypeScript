import { HojaRuta } from "../modeloA/HojaRuta.js";

export class Detalle {
  private _kmSalida: number;
  private _kmRegreso: number;
  private _horaSalida: number;
  private _horaRegreso: number;
  private _minutoSalida: number;
  private _minutoRegreso: number;
  private _hojaDeRuta: HojaRuta | null = null; // de * a 1 Bidireccional

  constructor(
    kmSalida: number,
    kmRegreso: number,
    horaSalida: number,
    horaRegreso: number,
    minutoSalida: number,
    minutoRegreso: number
  ) {
    if (kmSalida < 0) {
      throw new Error("El km de salida no puede ser negativo.");
    }
    if (kmRegreso < kmSalida) {
      throw new Error("El km de regreso no puede ser menor al de salida.");
    }
    if (horaSalida < 0 || horaSalida > 23) {
      throw new Error("La hora de salida debe estar entre 0 y 23.");
    }
    if (horaRegreso < 0 || horaRegreso > 23) {
      throw new Error("La hora de regreso debe estar entre 0 y 23.");
    }
    if (minutoSalida < 0 || minutoSalida > 59) {
      throw new Error("El minuto de salida debe estar entre 0 y 59.");
    }
    if (minutoRegreso < 0 || minutoRegreso > 59) {
      throw new Error("El minuto de regreso debe estar entre 0 y 59.");
    }

    this._kmSalida = kmSalida;
    this._kmRegreso = kmRegreso;
    this._horaSalida = horaSalida;
    this._horaRegreso = horaRegreso;
    this._minutoSalida = minutoSalida;
    this._minutoRegreso = minutoRegreso;
  }

  // Getters y Setters
  get kmSalida(): number {
    return this._kmSalida;
  }

  set kmSalida(value: number) {
    if (value < 0) throw new Error("El km de salida no puede ser negativo.");
    this._kmSalida = value;
  }

  get kmRegreso(): number {
    return this._kmRegreso;
  }

  set kmRegreso(value: number) {
    if (value < this._kmSalida) {
      throw new Error("El km de regreso no puede ser menor al de salida.");
    }
    this._kmRegreso = value;
  }

  get horaSalida(): number {
    return this._horaSalida;
  }

  set horaSalida(value: number) {
    if (value < 0 || value > 23) {
      throw new Error("La hora de salida debe estar entre 0 y 23.");
    }
    this._horaSalida = value;
  }

  get horaRegreso(): number {
    return this._horaRegreso;
  }

  set horaRegreso(value: number) {
    if (value < 0 || value > 23) {
      throw new Error("La hora de regreso debe estar entre 0 y 23.");
    }
    this._horaRegreso = value;
  }

  get minutoSalida(): number {
    return this._minutoSalida;
  }

  set minutoSalida(value: number) {
    if (value < 0 || value > 59) {
      throw new Error("El minuto de salida debe estar entre 0 y 59.");
    }
    this._minutoSalida = value;
  }

  get minutoRegreso(): number {
    return this._minutoRegreso;
  }

  set minutoRegreso(value: number) {
    if (value < 0 || value > 59) {
      throw new Error("El minuto de regreso debe estar entre 0 y 59.");
    }
    this._minutoRegreso = value;
  }

  get hojaDeRuta(): HojaRuta | null {
    return this._hojaDeRuta;
  }

  setHojaDeRuta(hoja: HojaRuta) { //relacion de detalle con hojaRuta
    if (this._hojaDeRuta !== null && this._hojaDeRuta !== hoja) {
      throw new Error("Este detalle ya pertenece a otra hoja de ruta.");
    }
    this._hojaDeRuta = hoja;
  }

}