import {ICBPER as TasaICBPERGlobal, IGV as TasaIGVGlobal, IVAP as TasaIVAPGlobal, TRIBUTO} from "../Global";

/**
 *
 * @param {Object} item - debe tener alguno de los siguientes precios: {`ValorUnitario`, `PrecioConISC`, `PrecioConIGV`, `PrecioConIVAP`, `PrecioVenta`}
 * @param {Number} TasaIGV
 * @param {Number} TasaICBPER
 * @param {Number} TasaIVAP
 */
export const setValorUnitario = (_item, TasaIGV = TasaIGVGlobal, TasaICBPER = TasaICBPERGlobal, TasaIVAP = TasaIVAPGlobal) => {
    const item = {..._item};
    if (!('ValorUnitario' in item)) {
        if (!('PrecioConISC' in item)) {
            if (!('PrecioConIGV' in item)) {
                if (!('PrecioConIVAP' in item)) {
                    if (!('PrecioVenta' in item)) {
                        console.warn(item);
                        throw new Error("No hay ningún precio para calcular");
                    }
                    item.PrecioConIVAP = item.Tributos.includes(TRIBUTO.ICBPER)
                        ? item.PrecioVenta - TasaICBPER
                        : item.PrecioVenta
                }
                item.PrecioConIGV = item.Tributos.includes(TRIBUTO.IVAP)
                    ? item.PrecioConIVAP / (1 + TasaIVAP)
                    : item.PrecioConIVAP
            }
            item.PrecioConISC = item.Tributos.includes(TRIBUTO.IGV)
                ? item.PrecioConIGV / (1 + TasaIGV)
                : item.PrecioConIGV
        }
        item.ValorUnitario = item.Tributos.includes(TRIBUTO.ISC)
            ? item.PrecioConISC / (1 + item.TasaISC)
            : item.PrecioConISC
    }
    return item.ValorUnitario;
}

/**
 *
 * @param {Object} item - atributos necesarios: { ValorUnitario, DescuentoSI, Tributos }, opcionales: { TasaISC }
 * @param {Number} TasaIGV
 * @param {Number} TasaICBPER
 * @param {Number} TasaIVAP
 */
export function setPreciosYDescuento(item, TasaIGV = TasaIGVGlobal, TasaICBPER = TasaICBPERGlobal, TasaIVAP = TasaIVAPGlobal) {
    const {
        ValorUnitario,
        DescuentoSI,
        TasaISC,
        Tributos
    } = item;

    const PrecioConISC = Tributos.includes(TRIBUTO.ISC)
        ? ValorUnitario * (1 + TasaISC)
        : ValorUnitario

    const PrecioConIGV = Tributos.includes(TRIBUTO.IGV)
        ? PrecioConISC * (1 + TasaIGV)
        : PrecioConISC

    const PrecioConIVAP = Tributos.includes(TRIBUTO.IVAP)
        ? PrecioConIGV * (1 + TasaIVAP)
        : PrecioConIGV

    const PrecioVenta = Tributos.includes(TRIBUTO.ICBPER)
        ? PrecioConIVAP + TasaICBPER
        : PrecioConIVAP

    const Descuento = DescuentoSI
        * (Tributos.includes(TRIBUTO.ISC) ? (1 + TasaISC) : 1)
        * (Tributos.includes(TRIBUTO.IGV) ? (1 + TasaIGV) : 1)
        * (Tributos.includes(TRIBUTO.IVAP) ? (1 + TasaIVAP) : 1)

    return {
        ...item,
        PrecioConISC,
        PrecioConIGV,
        PrecioConIVAP,
        PrecioVenta,
        Descuento,
    }
}

export function extractTwoDecimalsForNumber(number) {
    if (number) {
        const cant = 2
        let numberStr = number.toString()
        if (numberStr.includes('.')) {
            let indexOfPoint = numberStr.indexOf('.');
            let decimalPart = numberStr.substr(indexOfPoint + 1, numberStr.length);
            let normalPart = numberStr.substr(0, indexOfPoint);

            if (decimalPart.length > cant)
                decimalPart += numbersFactory(number - cant, "0")

            decimalPart = decimalPart.substr(0, cant);

            if (decimalPart.endsWith("9") || decimalPart.endsWith("99"))
                return Number(Number(normalPart + "." + decimalPart).toFixed(1));
            return Number(normalPart + "." + decimalPart);
        }
        // numberStr += numbersFactory(cant, "0")
        return Number(numberStr)
    }
    return number;
}

function numbersFactory(cant, number) {
    let str = "";
    for (let i = 0; i < cant; i++)
        str += number
    return str;
}

/**
 *
 * @param {Object} item - atributos necesarios: { Descuento, Tributos }, opcionales: { TasaISC }
 * @param {Number} TasaIGV
 * @param {Number} TasaICBPER
 * @param {Number} TasaIVAP
 */
export const getDescuentoSI = (item, TasaIGV = TasaIGVGlobal, TasaIVAP = TasaIVAPGlobal) => {
    const {
        Descuento,
        TasaISC,
        Tributos
    } = item;

    const DescuentoSinIVAP = Descuento / (Tributos.includes(TRIBUTO.IVAP) ? (1 + TasaIVAP) : 1)
    const DescuentoSinIGV = DescuentoSinIVAP / (Tributos.includes(TRIBUTO.IGV) ? (1 + TasaIGV) : 1)
    const DescuentoSI = DescuentoSinIGV / (Tributos.includes(TRIBUTO.ISC) ? (1 + TasaISC) : 1)

    return DescuentoSI;
}


export const calcularItem = (_item, TasaIGV = TasaIGVGlobal, TasaICBPER = TasaICBPERGlobal, TasaIVAP = TasaIVAPGlobal) => {
    let item = {..._item};
    const {
        ValorUnitario,
        Cantidad,
        Tributos,
        DescuentoSI,
        TasaISC,
    } = item
    const ValorBruto = ValorUnitario * Cantidad;
    const BaseImponible = ValorBruto - DescuentoSI;
    const ISC = (Tributos.includes(TRIBUTO.ISC))
        ? BaseImponible * TasaISC
        : 0;
    const IGV = (Tributos.includes(TRIBUTO.IGV))
        ? (BaseImponible + ISC) * TasaIGV
        : 0;
    const IVAP = (Tributos.includes(TRIBUTO.IVAP))
        ? (BaseImponible + ISC + IGV) * TasaIVAP
        : 0;
    const ICBPER = (Tributos.includes(TRIBUTO.ICBPER))
        ? Cantidad * TasaICBPER
        : 0;
    const Total = BaseImponible + ISC + IGV + IVAP + ICBPER;


    if (BaseImponible < 0) {
        console.warn(item);
        throw new Error(`BaseImponible es negativa: ${BaseImponible}`);
    }
    if (ISC < 0) {
        console.warn(item);
        throw new Error(`ISC es negativo: ${ISC}`);
    }
    if (IGV < 0) {
        console.warn(item);
        throw new Error(`IGV es negativo: ${IGV}`);
    }
    if (IVAP < 0) {
        console.warn(item);
        throw new Error(`IVAP es negativo: ${IVAP}`);
    }
    if (ICBPER < 0) {
        console.warn(item);
        throw new Error(`ICBPER es negativo: ${ICBPER}`);
    }

    item = setPreciosYDescuento(item, TasaIGV, TasaICBPER, TasaIVAP)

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

export const calcularVentaNormalizada = Venta => {

    const Items = Venta.Items.map(item => calcularItem(item, Venta.TasaIGV, Venta.TasaICBPER, Venta.TasaIVAP));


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

        SumatoriaDescuentos += item.DescuentoSI;

        /************************
         * TRIBUTOS PRINCIPALES *
         ************************/
        if (item.Tributos.includes(TRIBUTO.IGV)
            || item.Tributos.includes(TRIBUTO.IVAP)) SumatoriaGravadas += item.BaseImponible;
        else if (item.Tributos.includes(TRIBUTO.INAFECTO)) SumatoriaInafectas += item.BaseImponible;
        else if (item.Tributos.includes(TRIBUTO.EXONERADO)) SumatoriaExoneradas += item.BaseImponible;
        else if (item.Tributos.includes(TRIBUTO.EXPORTACION)) {
            console.warn(item);
            throw new Error(`No se ha configurado qué hacer cuando el tributo es "exportación"`);
        } else if (item.Tributos.includes(TRIBUTO.GRATUITO)) {
            console.warn(item);
            throw new Error(`No se ha configurado qué hacer cuando el tributo es "gratuito"`);
        } else if (item.Tributos.includes(TRIBUTO.OTROS)) {
            console.warn(item);
            throw new Error(`No se ha configurado qué hacer cuando el tributo es "otros"`);
        } else if (item.Tributos.length === 0) {
            console.warn(item);
            throw new Error(`El item no tiene tributos"`);
        } else {
            console.warn(item);
            throw new Error(`No se reconoce un id de tributo principal en: ${item.Tributos}`);
        }

        SumatoriaIGV += item.IGV
        SumatoriaISC += item.ISC
        SumatoriaIVAP += item.IVAP
    });

    const BasesImponiblesNoGratuitas = (SumatoriaGravadas + SumatoriaExoneradas + SumatoriaInafectas);

    const DescuentoGlobal = BasesImponiblesNoGratuitas * Venta.PorcentajeDescuento;
    const Descuento = DescuentoGlobal + SumatoriaDescuentos

    const Gravadas = SumatoriaGravadas * (1 - Venta.PorcentajeDescuento)
    const Exoneradas = SumatoriaExoneradas * (1 - Venta.PorcentajeDescuento)
    const Inafectas = SumatoriaInafectas * (1 - Venta.PorcentajeDescuento)
    const ISC = SumatoriaISC * (1 - Venta.PorcentajeDescuento)
    const IGV = SumatoriaIGV * (1 - Venta.PorcentajeDescuento)
    const IVAP = SumatoriaIVAP * (1 - Venta.PorcentajeDescuento)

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
    };
}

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

        if (item.Tributos.includes(TRIBUTO.ISC) && !item.TasaISC) {
            console.warn(item);
            throw new Error(`El producto está afecto al ISC, pero no posee una TasaISC válida: ${item.TasaISC}`)
        }

        /************************
         * Obtener el Descuento *
         ************************/
        if (!('DescuentoSI' in item)) {
            if (!('Descuento' in item)) item.DescuentoSI = 0;
            else item.DescuentoSI = getDescuentoSI(item, Venta.TasaIGV, Venta.TasaIVAP);
        } else {
            item.DescuentoSI = item.DescuentoSI || 0;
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
