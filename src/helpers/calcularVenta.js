import { TRIBUTO, IGV as TasaIGVGlobal, ICBPER as TasaICBPERGlobal, IVAP as TasaIVAPGlobal } from "../Global";

/**
 * 
 * @param {Object} item - debe tener alguno de los siguientes precios: {`ValorUnitario`, `PrecioConISC`, `PrecioConIGV`, `PrecioConIVAP`, `PrecioVenta`}
 * @param {Number} TasaIGV 
 * @param {Number} TasaICBPER 
 * @param {Number} TasaIVAP 
 */
export const setValorUnitario = (_item, TasaIGV=TasaIGVGlobal, TasaICBPER=TasaICBPERGlobal, TasaIVAP=TasaIVAPGlobal) => {
    const item = {..._item};
    if (!('ValorUnitario' in item)) {
        if (!('PrecioConISC' in item)) {
            if (!('PrecioConIGV' in item)) {
                if (!('PrecioConIVAP' in item)) {
                    if (!('PrecioVenta' in item)) {
                        throw new Error("No hay ningún precio para calcular");
                    }
                    item.PrecioConIVAP =    item.Tributos.includes(TRIBUTO.ICBPER)
                                                ? item.PrecioVenta - TasaICBPER
                                                : item.PrecioVenta
                }
                item.PrecioConIGV =     item.Tributos.includes(TRIBUTO.IVAP)
                                            ? item.PrecioConIVAP / ( 1 + TasaIVAP)
                                            : item.PrecioConIVAP
            }
            item.PrecioConISC =     item.Tributos.includes(TRIBUTO.IGV)
                                        ? item.PrecioConIGV / ( 1 + TasaIGV)
                                        : item.PrecioConIGV
        }
        item.ValorUnitario =    item.Tributos.includes(TRIBUTO.ISC)
                                    ? item.PrecioConISC / ( 1 + item.TasaISC)
                                    : item.PrecioConISC
    }
    return item.ValorUnitario;
}

/**
 *  
 * @param {Object} item - atributos necesarios: { ValorUnitario, Descuento, Tributos }, opcionales: { TasaISC }
 * @param {Number} TasaIGV 
 * @param {Number} TasaICBPER 
 * @param {Number} TasaIVAP 
 */
export const setPreciosYDescuentoDI = (item, TasaIGV=TasaIGVGlobal, TasaICBPER=TasaICBPERGlobal, TasaIVAP=TasaIVAPGlobal) => {
    const {
        ValorUnitario,
        Descuento,
        TasaISC,
        Tributos
    } = item;

    const PrecioConISC =    Tributos.includes(TRIBUTO.ISC)
                                ? ValorUnitario * (1 + TasaISC)
                                : ValorUnitario
    const PrecioConIGV =    Tributos.includes(TRIBUTO.IGV)
                                ? PrecioConISC * (1 + TasaIGV)
                                : PrecioConISC
    const PrecioConIVAP =   Tributos.includes(TRIBUTO.IVAP)
                                ? PrecioConIGV * (1 + TasaIVAP)
                                : PrecioConIGV
    const PrecioVenta =     Tributos.includes(TRIBUTO.ICBPER)
                                ? PrecioConIVAP + TasaICBPER
                                : PrecioConIVAP
    const DescuentoDI = Descuento
                        * (Tributos.includes(TRIBUTO.ISC) ? (1 + TasaISC) : 1)
                        * (Tributos.includes(TRIBUTO.IGV) ? (1 + TasaIGV) : 1)
                        * (Tributos.includes(TRIBUTO.IVAP) ? (1 + TasaIVAP) : 1)

    return {
        ...item,
        PrecioConISC,
        PrecioConIGV,
        PrecioConIVAP,
        PrecioVenta,
        DescuentoDI,
    }
}

/**
 *  
 * @param {Object} item - atributos necesarios: { DescuentoDI, Tributos }, opcionales: { TasaISC }
 * @param {Number} TasaIGV 
 * @param {Number} TasaICBPER 
 * @param {Number} TasaIVAP 
 */
export const getDescuento = (item, TasaIGV=TasaIGVGlobal, TasaICBPER=TasaICBPERGlobal, TasaIVAP=TasaIVAPGlobal) => {
    const {
        DescuentoDI,
        TasaISC,
        Tributos
    } = item;
    
    const DescuentoSinICBPER =  DescuentoDI -        (Tributos.includes(TRIBUTO.ICBPER) ? TasaICBPER     : 0)
    const DescuentoSinIVAP =    DescuentoSinICBPER / (Tributos.includes(TRIBUTO.IVAP)   ? (1 + TasaIVAP) : 1)
    const DescuentoSinIGV =     DescuentoSinIVAP /   (Tributos.includes(TRIBUTO.IGV)    ? (1 + TasaIGV)  : 1)
    const Descuento =           DescuentoSinIGV /    (Tributos.includes(TRIBUTO.ISC)    ? (1 + TasaISC)  : 1)

    return Descuento;
}

/**
 * Esta función recibe un item del formato:
 * ```js
 * {
 *     TasaISC: 0.04,
 *     Tributos: [TRIBUTO.IGV, TRIBUTO.ICBPER, TRIBUTO.ISC],
 *     ValorUnitario: 4,
 *     Cantidad: 30,
 *     Descuento: 2,
 * }
 * ```
 * Y devuelve el mismo item, pero con los siguientes atributos (calculados):
 *   - PrecioConISC
 *   - PrecioConIGV
 *   - PrecioConIVAP
 *   - PrecioVenta
 *   - ValorBruto
 *   - DescuentoDI
 *   - BaseImponible
 *   - IGV
 *   - ISC
 *   - ICBPER
 *   - IVAP
 *   - Total
 * 
 * @param {Object} item - item que se va a calcular
 * @param {Number} TasaIGV - La tasa IGV a usar
 * @param {Number} TasaICBPER - La tasa ICBPER a usar
 * @param {Number} TasaIVAP - La tasa IVAP a usar
 */
export const calcularItem = (_item, TasaIGV=TasaIGVGlobal, TasaICBPER=TasaICBPERGlobal, TasaIVAP=TasaIVAPGlobal) => {
    let item = {..._item};
    const {
        ValorUnitario,
        Cantidad,
        Tributos,
        Descuento,
        TasaISC,
    } = item
    const ValorBruto = ValorUnitario * Cantidad;
    const BaseImponible = ValorBruto - Descuento;
    const ISC =     (Tributos.includes(TRIBUTO.ISC))
                        ? BaseImponible * TasaISC
                        : 0;
    const IGV =     (Tributos.includes(TRIBUTO.IGV))
                        ? (BaseImponible + ISC) * TasaIGV
                        : 0;
    const IVAP =    (Tributos.includes(TRIBUTO.IVAP))
                        ? (BaseImponible + ISC + IGV) * TasaIVAP
                        : 0;
    const ICBPER =  (Tributos.includes(TRIBUTO.ICBPER))
                        ? Cantidad * TasaICBPER
                        : 0;
    const Total = BaseImponible + ISC + IGV + IVAP + ICBPER;


    if (BaseImponible < 0)  throw new Error(`BaseImponible es negativa: ${BaseImponible}`);
    if (ISC  < 0)           throw new Error(`ISC es negativo: ${ISC}`);
    if (IGV  < 0)           throw new Error(`IGV es negativo: ${IGV}`);
    if (IVAP < 0)           throw new Error(`IVAP es negativo: ${IVAP}`);
    if (ICBPER < 0)         throw new Error(`ICBPER es negativo: ${ICBPER}`);

    item = setPreciosYDescuentoDI(item, TasaIGV, TasaICBPER, TasaIVAP)

    const TotalPV = (item.PrecioVenta * Cantidad - item.DescuentoDI);
    const diffTotales = Math.abs(TotalPV - Total);
    if (diffTotales >= 0.000001) {
        console.error(`Hay una diferencia entre el "Total":${Total} y el "TotalPV":${TotalPV} de "${diffTotales}". Esto no deberia ocurrir,
                       hay que chequear la función calcularVenta(), antes de que genere una diferencia significativa y deje de funcionar`)
        console.error('Este es el item que generó la diferencia:',item)
        if (diffTotales >= 0.001) {
            throw new Error(`Error de cálculo. No concuerdan el "Total" con el "TotalPV" por "${diffTotales}" de diferencia`)
        }
    }

    return {
        ...item,
        ValorBruto,
        BaseImponible,
        IGV,
        ISC,
        ICBPER,
        IVAP,
        Total,
    }
}

/**
 * Recibe un objeto Venta ya estandarizado con `ValorUnitario`, `PorcentajeDescuento`,
 * `TasaIGV`, `TasaICBPER`, `TasaIVAP` y por cada item el `Descuento`.
 * @param {Object} Venta
 */
export const calcularVentaNormalizada = Venta => {

    const Items = Venta.Items.map(item=>calcularItem(item, Venta.TasaIGV, Venta.TasaICBPER, Venta.TasaIVAP));

    let SumatoriaGravadas = 0;
    let SumatoriaExoneradas = 0;
    let SumatoriaInafectas = 0;
    let SumatoriaDescuentos = 0;
    let SumatoriaISC = 0;
    let SumatoriaIGV = 0;
    let SumatoriaIVAP = 0;
    let Gratuitas = 0;
    let ICBPER = 0;
    Items.forEach(item => {

        ICBPER += item.ICBPER;

        if (item.Gratuito) {
            Gratuitas += item.BaseImponible;
            return;
        }

        SumatoriaDescuentos += item.Descuento;

        /************************
         * TRIBUTOS PRINCIPALES *
         ************************/
        if      (item.Tributos.includes(TRIBUTO.IGV)
              || item.Tributos.includes(TRIBUTO.IVAP))      SumatoriaGravadas += item.BaseImponible;
        else if (item.Tributos.includes(TRIBUTO.INAFECTO))  SumatoriaInafectas += item.BaseImponible;
        else if (item.Tributos.includes(TRIBUTO.EXONERADO)) SumatoriaExoneradas += item.BaseImponible;
        else if (item.Tributos.includes(TRIBUTO.EXPORTACION)) throw new Error(`No se ha configurado qué hacer cuando el tributo es "exportación"`);
        else if (item.Tributos.includes(TRIBUTO.GRATUITO))    throw new Error(`No se ha configurado qué hacer cuando el tributo es "gratuito"`);
        else if (item.Tributos.includes(TRIBUTO.OTROS))       throw new Error(`No se ha configurado qué hacer cuando el tributo es "otros"`);
        else if (item.Tributos.length === 0)                  throw new Error(`El item no tiene tributos"`);
        else {
            console.error(item);
            throw new Error(`No se reconoce un id de tributo principal en: ${item.Tributos}`);
        }

        SumatoriaIGV += item.IGV
        SumatoriaISC += item.ISC
        SumatoriaIVAP += item.IVAP
    });

    const BasesImponiblesNoGratuitas =  ( SumatoriaGravadas + SumatoriaExoneradas + SumatoriaInafectas );

    const DescuentoGlobal = BasesImponiblesNoGratuitas * Venta.PorcentajeDescuento;
    const Descuento = DescuentoGlobal + SumatoriaDescuentos

    const Gravadas = SumatoriaGravadas * (1-Venta.PorcentajeDescuento)
    const Exoneradas = SumatoriaExoneradas * (1-Venta.PorcentajeDescuento)
    const Inafectas = SumatoriaInafectas * (1-Venta.PorcentajeDescuento)
    const ISC = SumatoriaISC * (1-Venta.PorcentajeDescuento)
    const IGV = SumatoriaIGV * (1-Venta.PorcentajeDescuento)
    const IVAP = SumatoriaIVAP * (1-Venta.PorcentajeDescuento)

    const Total = (
        Gravadas
        + Exoneradas
        + Inafectas
        + ISC
        + IGV
        + IVAP
        + ICBPER
    );

    return {
        ...Venta,
        Items,
        DescuentoGlobal,
        Descuento,
        Gravadas,
        Exoneradas,
        Inafectas,
        Gratuitas,
        ISC,
        IGV,
        IVAP,
        ICBPER,
        Total,
    }
}

/**
 * Recibe como parámetro una venta, que puede tener un descuento al monto total, y los items pueden tener el precio en alguna de sus presentaciones:
 *  - ValorUnitario      // sin impuestos
 *  - PrecioConISC       // con el impuesto ISC (Si aplica)
 *  - PrecioConIGV       // con los impuestos ISC e IGV (Si aplican)
 *  - PrecioConIVAP      // con los impuestos ISC, IGV e IVAP (Si aplican)
 *  - PrecioVenta        // con todos los impuestos que apliquen (ISC, IGV y/o ICBPER)
 * 
 * Formato de la venta:
 * 
 * ```js
 * {
 *     Descuento: 123,
 *     // PorcentajeDescuento: 0.10,  // alternativa al `Descuento` como monto
 *     TasaIGV: 0.18,       // OPCIONAL: por defecto es la tasa actual que viene de `Globals.js`
 *     TasaICBPER: 0.10,    // OPCIONAL: por defecto es la tasa actual que viene de `Globals.js`
 *     TasaIVAP: 0.04,      // OPCIONAL: por defecto es la tasa actual que viene de `Globals.js`
 *     Items: [
 *         {
 *             ValorUnitario: 10,
 *             // PrecioConISC: 10,        // alternativa al `ValorUnitario`
 *             // PrecioConIGV: 11.8,      // alternativa al `ValorUnitario`
 *             // PrecioConIVAP: 11.8,     // alternativa al `ValorUnitario`
 *             // PrecioVenta: 11.9,       // alternativa al `ValorUnitario`
 *             Cantidad: 40,
 *             // TasaISC: 0.0,            // cuando el producto está afectado por ISC
 *             Descuento: 5,               // OPCIONAL: por defecto es 0
 *             // DescuentoDI: 5.9,
 *             Gratuito: true,
 *             Tributos: [TRIBUTO.IGV,TRIBUTO.ICBPER]
 *         },
 *     ]
 * }
 * ```
 * 
 * @param {Object} Venta - Venta que se va a totalizar
 */
export const calcularVenta = _Venta => {
    const Venta = {..._Venta};
    /************************
     * Normalizar Impuestos *
     ************************/
    // Si no existe la tasa, asignar el valor actual
    Venta.TasaIGV = Venta.TasaIGV || TasaIGVGlobal;
    Venta.TasaICBPER = Venta.TasaICBPER || TasaICBPERGlobal;
    Venta.TasaIVAP = Venta.TasaIVAP || TasaIVAPGlobal;

    /********************
     * Normalizar Items *
     ********************/
    Venta.Items = Venta.Items.map(_item => {
        const item = {..._item};

        if (item.Tributos.includes(TRIBUTO.ISC) && !item.TasaISC ) {
            throw new Error(`El producto está afecto al ISC, pero no posee una TasaISC válida: ${item.TasaISC}`)
        }

        /************************
         * Obtener el Descuento *
         ************************/
        if (!('Descuento' in item)) {
            if (!('DescuentoDI' in item))   item.Descuento = 0;
            else                            item.Descuento = getDescuento(item);
        } else {
            item.Descuento = item.Descuento || 0;
        }

        /****************************
         * Obtener el ValorUnitario *
         ****************************/
        item.ValorUnitario = setValorUnitario(item, Venta.TasaIGV, Venta.TasaICBPER, Venta.TasaIVAP);

        return item
    })

    /**************************************
     * Obtener el Porcentaje de Descuento *
     **************************************/
    if (!('PorcentajeDescuento' in Venta)) {
        Venta.PorcentajeDescuento = 0
        if (Venta.Descuento) {
            const {Total, ICBPER} = calcularVentaNormalizada(Venta);
            Venta.PorcentajeDescuento = Venta.Descuento / (Total - ICBPER)
        }
    }

    /*******************
     * Totalizar Venta *
     *******************/
    return calcularVentaNormalizada(Venta);
}

export default calcularVenta;