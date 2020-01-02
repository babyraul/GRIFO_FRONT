import { GRAVADA, INAFECTA, EXONERADA } from "../Global";

/**
 * Esta función recibe un item del formato:
 * ```js
 * {
 *     TasaISC: 0.04,
 *     IdGrupoClasificacionIgv: GRAVADA,
 *     Icbper: true,
 *     ValorUnitario: 4,
 *     Cantidad: 30,
 *     Descuento: 2,
 * }
 * ```
 * Y devuelve el mismo item, pero con los siguientes atributos (calculados):
 *   - ValorBruto
 *   - BaseImponible
 *   - IGV
 *   - ISC
 *   - ICBPER
 *   - Importe
 * 
 * @param {Object} item - item que se va a calcular
 * @param {Number} TasaIGV - La tasa IGV a usar
 * @param {Number} TasaICBPER - La tasa ICBPER a usar
 */
export const calcularItem = (item, TasaIGV, TasaICBPER) => {
    const {
        ValorUnitario,
        Cantidad,
        IdGrupoClasificacionIgv,
        Descuento,
        Icbper,
        TasaISC,
    } = item
    const ValorBruto = ValorUnitario * Cantidad;
    const BaseImponible = ValorBruto - Descuento;
    const ISC =     (TasaISC > 0)
                        ? BaseImponible * TasaISC
                        : 0;
    const IGV =     (IdGrupoClasificacionIgv === GRAVADA)
                        ? (BaseImponible + ISC) * TasaIGV
                        : 0;
    const ICBPER =  (Icbper)
                        ? Cantidad * TasaICBPER
                        : 0;
    const Importe = BaseImponible + ISC + IGV + ICBPER;

    if (Importe < ICBPER) {
        throw new Error("El Importe no debe ser menor al ICBPER")
    }

    return {
        ...item,
        ValorBruto,
        BaseImponible,
        IGV,
        ISC,
        ICBPER,
        Importe,
    }
}

/**
 * @param {Object} Venta - Venta ya normalizada que se va a totalizar
 */
export const calcularVentaNormalizada = Venta => {

    const Items = Venta.Items.map(item=>calcularItem(item, Venta.TasaIGV, Venta.TasaICBPER));

    let SumatoriaGravadas = 0;
    let SumatoriaExoneradas = 0;
    let SumatoriaInafectas = 0;
    let SumatoriaDescuentos = 0;
    let SumatoriaIGV = 0;
    let SumatoriaISC = 0;
    let TotalGratuitas = 0;
    let TotalICBPER = 0;
    Items.forEach(item => {
        const {
            Gratuito,
            Descuento,
            IdGrupoClasificacionIgv,
            BaseImponible,
            IGV,
            ISC,
            ICBPER,
        } = item

        TotalICBPER += ICBPER;

        if (Gratuito) {
            TotalGratuitas += BaseImponible;
            return;
        }

        SumatoriaDescuentos += Descuento;

        switch (IdGrupoClasificacionIgv) {
            case GRAVADA:
                SumatoriaGravadas += BaseImponible;
                SumatoriaIGV += IGV
                SumatoriaISC += ISC
                break;
            case INAFECTA:
                SumatoriaInafectas += BaseImponible;
                break;
            case EXONERADA:
                SumatoriaExoneradas += BaseImponible;
                break;
            default:
                throw new Error(`Desconocido IdGrupoClasificacionIgv:${IdGrupoClasificacionIgv}`);
        }
    });

    const BasesImponiblesNoGratuitas =  (   SumatoriaGravadas
                                            + SumatoriaExoneradas
                                            + SumatoriaInafectas
                                        );
    const DescuentoGlobal = BasesImponiblesNoGratuitas * Venta.PorcentajeDescuento;
    const TotalDescuentos = DescuentoGlobal + SumatoriaDescuentos

    const TotalGravadas = SumatoriaGravadas * (1-Venta.PorcentajeDescuento)
    const TotalExoneradas = SumatoriaExoneradas * (1-Venta.PorcentajeDescuento)
    const TotalInafectas = SumatoriaInafectas * (1-Venta.PorcentajeDescuento)
    const TotalIGV = SumatoriaIGV * (1-Venta.PorcentajeDescuento)
    const TotalISC = SumatoriaISC * (1-Venta.PorcentajeDescuento)

    const Total = (
        TotalGravadas
        + TotalExoneradas
        + TotalInafectas
        + TotalIGV
        + TotalISC
        + TotalICBPER
    );

    return {
        ...Venta,
        Items,
        DescuentoGlobal,
        TotalDescuentos,
        TotalGravadas,
        TotalExoneradas,
        TotalInafectas,
        TotalGratuitas,
        TotalIGV,
        TotalISC,
        TotalICBPER,
        Total,
    }
}

/**
 * Recibe como parámetro una venta, que puede tener un descuento al monto total, y los items pueden tener el precio en alguna de sus presentaciones:
 *  - ValorUnitario         // sin impuestos
 *  - PrecioConISC          // con el impuesto ISC (Si aplica)
 *  - PrecioConIGV       // con los impuestos ISC e IGV (Si aplican)
 *  - PrecioVenta           // con todos los impuestos que apliquen (ISC, IGV y/o ICBPER)
 * 
 * Formato de la venta:
 * 
 * ```js
 * {
 *     Descuento: 123,
 *     // PorcentajeDescuento: 0.10,  // alternativa al `Descuento` como monto
 *     TasaIGV: 0.18,
 *     TasaICBPER: 0.10,
 *     Items: [
 *         {
 *             ValorUnitario: 10,
 *             // PrecioConISC: 10,           // alternativa al `ValorUnitario`
 *             // PrecioConIGV: 11.8,      // alternativa al `ValorUnitario`
 *             // PrecioVenta: 11.9,          // alternativa al `ValorUnitario`
 *             Cantidad: 40,
 *             // TasaISC: 0.0,
 *             IdGrupoClasificacionIgv: GRAVADA,
 *             Descuento: 5,
 *             Gratuito: true,
 *             Icbper: true,
 *         },
 *     ]
 * }
 * ```
 * 
 * @param {Object} Venta - Venta que se va a totalizar
 */
export const calcularVenta = Venta => {
    /********************
     * Normalizar Items *
     ********************/
    Venta.Items = Venta.Items.map(item => {

        // TasaISC = 0, si no tiene un valor
        item.TasaISC = item.TasaISC || 0
        // Descuento = 0, si no tiene un valor
        item.Descuento = item.Descuento || 0

        /****************************
         * Obtener el ValorUnitario *
         ****************************/
        if (!('ValorUnitario' in item)) {
            if (!('PrecioConISC' in item)) {
                if (!('PrecioConIGV' in item)) {
                    if (!('PrecioVenta' in item))       throw new Error("No hay ningún precio para calcular");
                    item.PrecioConIGV = item.PrecioVenta - (item.Icbper) ? Venta.TasaICBPER : 0;
                }
                item.PrecioConISC = item.PrecioConIGV / ( 1 + (item.IdGrupoClasificacionIgv === GRAVADA) ? Venta.TasaIGV : 0 );
            }
            item.ValorUnitario = item.PrecioConISC / ( 1 + item.TasaISC );
        }

        return item
    })

    /**************************************
     * Obtener el Porcentaje de Descuento *
     **************************************/
    if (!('PorcentajeDescuento' in Venta)) {
        Venta.PorcentajeDescuento = 0
        if (Venta.Descuento) {
            const {Total, TotalICBPER} = calcularVentaNormalizada(Venta);
            Venta.PorcentajeDescuento = Venta.Descuento / (Total - TotalICBPER)
        }
    }

    /*******************
     * Totalizar Venta *
     *******************/
    return calcularVentaNormalizada(Venta);
}

export default calcularVentaNormalizada;