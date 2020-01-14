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
                DescuentoSI: 5,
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
                DescuentoSI: 2,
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
                DescuentoSI: 3,
                Tributos: [TRIBUTO.INAFECTO, TRIBUTO.ICBPER],
            },
            {
                TasaISC: 0.04,
                ValorUnitario: 4,
                Cantidad: 30,
                DescuentoSI: 2,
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
                DescuentoSI: 5,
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
    },{
        Descuento: 0,
        TasaIGV: 0.18,
        TasaICBPER: 0.2,
        TasaIVAP: 0.04,
        Items: [
          {
            ValorUnitario: 70,
            Cantidad: 1,
            DescuentoSI: 0,
            Tributos: [
              1,
              3
            ],
            TasaISC: 0.15,
            IdStock: 4292,
            PrecioReferencial: 94.99,
            IdAfectacionIgv: 1,
            IdPresentacion: 362,
            TipoCambio: 1
          },
          {
            ValorUnitario: 169.491525,
            Cantidad: 1,
            DescuentoSI: 0,
            Tributos: [
              4,
              1
            ],
            TasaISC: null,
            IdStock: 12370,
            PrecioReferencial: 200.199999,
            IdAfectacionIgv: 1,
            IdPresentacion: 1516,
            TipoCambio: 1
          },
          {
            ValorUnitario: 5,
            Cantidad: 1,
            DescuentoSI: 0,
            Tributos: [
              8
            ],
            TasaISC: 0,
            IdStock: 12762,
            PrecioReferencial: 5,
            IdAfectacionIgv: 11,
            IdPresentacion: 1573,
            TipoCambio: 1
          },
          {
            ValorUnitario: 14,
            Cantidad: 1,
            DescuentoSI: 0,
            Tributos: [
              7
            ],
            TasaISC: 0,
            IdStock: 12748,
            PrecioReferencial: 14,
            IdAfectacionIgv: 1,
            IdPresentacion: 1571,
            TipoCambio: 1
          },
          {
            ValorUnitario: 8.474576,
            Cantidad: 1,
            DescuentoSI: 0,
            Tributos: [
              1
            ],
            TasaISC: null,
            IdStock: 4320,
            PrecioReferencial: 10,
            IdAfectacionIgv: 1,
            IdPresentacion: 366,
            TipoCambio: 1
          }
        ]
      },{
        Items: [
            {
                PrecioVenta: 1.2,
                Descuento: 0,
                Cantidad: 3,
                Tributos: [TRIBUTO.IGV, TRIBUTO.ICBPER],
            },{
                PrecioVenta: 1.2,
                Descuento: 1,
                Cantidad: 3,
                Tributos: [TRIBUTO.IGV, TRIBUTO.ICBPER],
            },
        ]
    }
]

test('calcula venta correctamente', () => {
    const VentasTotalizadas = VentasDePruebas.map(venta => calcularVenta(venta))
    expect(VentasTotalizadas).toMatchSnapshot();
});

