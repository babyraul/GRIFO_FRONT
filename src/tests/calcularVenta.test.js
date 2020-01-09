import { TRIBUTO } from "../Global";
import { calcularVenta } from '../helpers/calcularVenta';

const VentasDePruebas = [
    {
        TasaIGV: 0.18,
        TasaICBPER: 0.10,
        TasaIVAP: 0.04,
        Items: [
            {
                ValorUnitario: 2,
                Cantidad: 40,
                Descuento: 5,
                Tributos: [TRIBUTO.IGV],
            },
            {
                ValorUnitario: 3,
                Cantidad: 10,
                Tributos: [TRIBUTO.EXONERADO],
            },
            {
                ValorUnitario: 1.5,
                Cantidad: 20,
                Descuento: 2,
                Tributos: [TRIBUTO.INAFECTO],
            },
            {
                ValorUnitario: 2,
                Cantidad: 100,
                TasaISC: 0.10,
                Tributos: [TRIBUTO.IGV, TRIBUTO.ISC],
            },
            {
                Gratuito: true,
                ValorUnitario: 3,
                Cantidad: 50,
                Tributos: [TRIBUTO.IGV],
            },
            {
                Gratuito: true,
                ValorUnitario: 2,
                Cantidad: 60,
                Tributos: [TRIBUTO.EXONERADO],
            },
            {
                TasaISC: 0.05,
                Gratuito: true,
                ValorUnitario: 4,
                Cantidad: 70,
                Tributos: [TRIBUTO.IGV, TRIBUTO.ISC],
            },
            {
                ValorUnitario: 3,
                Cantidad: 100,
                Tributos: [TRIBUTO.IGV, TRIBUTO.ICBPER],
            },
            {
                ValorUnitario: 2,
                Cantidad: 70,
                Descuento: 3,
                Tributos: [TRIBUTO.INAFECTO, TRIBUTO.ICBPER],
            },
            {
                TasaISC: 0.04,
                ValorUnitario: 4,
                Cantidad: 30,
                Descuento: 2,
                Tributos: [TRIBUTO.IGV, TRIBUTO.ISC, TRIBUTO.ICBPER],
            },
            {
                ValorUnitario: 0.05,
                Cantidad: 4,
                Tributos: [TRIBUTO.IGV, TRIBUTO.ICBPER],
            },
        ]
    },{
        Descuento: 123,
        Items: [
            {
                ValorUnitario: 2,
                Cantidad: 40,
                Descuento: 5,
                Tributos: [TRIBUTO.IGV],
            },
        ]
    },{
        PorcentajeDescuento: 0.05,
        Items: [
            {
                PrecioVenta: 2,
                Cantidad: 40,
                Tributos: [TRIBUTO.IGV],
            },
        ]
    }
]

test('calcula venta correctamente', () => {
    const VentasTotalizadas = VentasDePruebas.map(venta => calcularVenta(venta))
    expect(VentasTotalizadas).toMatchSnapshot();
});

