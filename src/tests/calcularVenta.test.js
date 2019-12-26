import { GRAVADA, INAFECTA, EXONERADA } from "../Global";
import { calcularVentaNormalizada } from '../helpers/calcularVenta';

const VentaDePrueba = {
    TasaIGV: 0.18,
    TasaICBPER: 0.10,
    Items: [
        {
            ValorUnitario: 2,
            Cantidad: 40,
            IdGrupoClasificacionIgv: GRAVADA,
            Descuento: 5,
        },
        {
            ValorUnitario: 3,
            Cantidad: 10,
            IdGrupoClasificacionIgv: EXONERADA,
        },
        {
            ValorUnitario: 1.5,
            Cantidad: 20,
            IdGrupoClasificacionIgv: INAFECTA,
            Descuento: 2,
        },
        {
            ValorUnitario: 2,
            Cantidad: 100,
            IdGrupoClasificacionIgv: GRAVADA,
            TasaISC: 0.10
        },
        {
            Gratuito: true,
            IdGrupoClasificacionIgv: GRAVADA,
            ValorUnitario: 3,
            Cantidad: 50,
        },
        {
            IdGrupoClasificacionIgv: EXONERADA,
            Gratuito: true,
            ValorUnitario: 2,
            Cantidad: 60,
        },
        {
            TasaISC: 0.05,
            IdGrupoClasificacionIgv: GRAVADA,
            Gratuito: true,
            ValorUnitario: 4,
            Cantidad: 70,
        },
        {
            IdGrupoClasificacionIgv: GRAVADA,
            Icbper: true,
            ValorUnitario: 3,
            Cantidad: 100,
        },
        {
            IdGrupoClasificacionIgv: INAFECTA,
            Icbper: true,
            ValorUnitario: 2,
            Cantidad: 70,
            Descuento: 3,
        },
        {
            TasaISC: 0.04,
            IdGrupoClasificacionIgv: GRAVADA,
            Icbper: true,
            ValorUnitario: 4,
            Cantidad: 30,
            Descuento: 2,
        },
        {
            IdGrupoClasificacionIgv: GRAVADA,
            Icbper: true,
            ValorUnitario: 0.05,
            Cantidad: 4,
        },
    ]
}

test('calcula venta correctamente', () => {
    const VentaTotalizada = calcularVentaNormalizada(VentaDePrueba)
    expect(VentaTotalizada).toMatchSnapshot();
});

