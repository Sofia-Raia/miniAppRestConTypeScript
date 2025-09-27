import { Vehiculo } from "../modeloA/Vehiculo.js";
import { HojaRuta } from "../modeloA/HojaRuta.js";
import { Detalle } from "../modeloA/Detalle.js";
export class TestA {
    static ejecutar() {
        let respuesta = "";
        // 1. Crear vehículo
        const vehiculo = new Vehiculo("ABC123", "Toyota", "Corolla");
        // 2. Crear hojas de ruta
        const hoja1 = new HojaRuta(1, new Date("2025-01-10"));
        const hoja2 = new HojaRuta(2, new Date("2025-01-15"));
        const hoja3 = new HojaRuta(3, new Date("2025-01-20"));
        // 3. Crear detalles para cada hoja
        const detallesHoja1 = [
            new Detalle(100, 150, 8, 10, 0, 30),
            new Detalle(150, 180, 10, 11, 15, 45),
            new Detalle(180, 200, 11, 12, 0, 20)
        ];
        const detallesHoja2 = [
            new Detalle(200, 250, 9, 11, 5, 25),
            new Detalle(250, 300, 11, 13, 0, 30),
            new Detalle(300, 350, 13, 15, 10, 40)
        ];
        const detallesHoja3 = [
            new Detalle(350, 400, 7, 9, 0, 20),
            new Detalle(400, 450, 9, 10, 15, 45),
            new Detalle(450, 500, 10, 12, 0, 30)
        ];
        // 4. Asignar detalles a cada hoja
        detallesHoja1.forEach(d => hoja1.agregarDetalle(d));
        detallesHoja2.forEach(d => hoja2.agregarDetalle(d));
        detallesHoja3.forEach(d => hoja3.agregarDetalle(d));
        // 5. Asignar hojas al vehículo
        vehiculo.agregarHojaRuta(hoja1);
        vehiculo.agregarHojaRuta(hoja2);
        vehiculo.agregarHojaRuta(hoja3);
        // 6. Mostrar resultados
        respuesta += `Vehículo: con patente ${vehiculo.patente}, marca: ${vehiculo.marca},modelo: ${vehiculo.modelo}
        `;
        vehiculo.hojasRuta.forEach(hr => {
            respuesta += `Hoja de Ruta: n°: ${hr.numero} - Fecha: ${hr.fecha.toLocaleDateString()} - Total km: ${hr.calcularTotalKilometros()}
            `;
            hr.detalles.forEach((d, i) => {
                respuesta += `Detalle ${i + 1}: kmSalida=${d.kmSalida}, kmRegreso=${d.kmRegreso}, horaSalida=${d.horaSalida}:${d.minutoSalida}, horaRegreso=${d.horaRegreso}:${d.minutoRegreso}
                `;
            });
        });
        // 7. Calcular total de kms en un rango
        const totalKms = vehiculo.calcularTotalKilometrosRecorridos(new Date("2025-01-01"), new Date("2025-01-31"));
        respuesta += `Total de kilómetros recorridos en enero 2025:, ${totalKms}`;
        return respuesta;
    }
}
;
//# sourceMappingURL=TestA.js.map