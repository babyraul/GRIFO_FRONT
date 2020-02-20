//Impuestos
export const IGV = 0.18
export const ICBPER = 0.20;
export const IVAP = 0.04;

//Tipos de PrecioPlantilla
export const PRECIO_COSTO = 1;
export const PRECIO_MENOR = 2;
export const PRECIO_MAYOR = 3;
export const PRECIO_VALE = 4;
export const PRECIO_FAMILIAR = 5;
export const PRECIO_ESPECIAL = 6;

//TIPOS COMPROBANTE
export const FACTURA = 2;
export const BOLETA = 4;
export const VALE = 1;

//TIPOS PAGO
export const EFECTIVO = 1;
export const MASTER = 2;
export const VISA = 3;
export const AMERICAN = 4;
export const OTROS = 5;
export const PAGO_CREDITO = 6;

//MODALIDAD PAGO
export const CONTADO = 1;
export const CREDITO = 2;
export const MIXTO = 3;
export const OTRA_MODALIDAD_PAGO = 4;

//TIPO DOCUMENTO CLIENTE
export const RUC = 6;
export const DNI = 1;
export const CARNE_EXTRANJERIA = 4;
export const PASAPORTE = 7;
export const GENERICO = 99;
export const CEDULA_DIPLOMATICA_IDENTIDAD = 'A';

//PLAZOS DE CRÉDITOS
export const QUINCEDIAS = 1;
export const TREINTADIAS = 2;
export const CUARENTAYCINCODIAS = 3;
export const SESENTADIAS = 4;
export const NOVENTADIAS = 5;
export const CIENTOVEINTEDIAS = 6;
export const CIENTOCINCUENTADIAS = 7;
export const CIENTOOCHENTADIAS = 8;

//IdGrupoAfectacionIGV
export const GRAVADA = 1;
export const EXONERADA = 2;
export const INAFECTA = 3;
export const EXPORTACION = 4;

//TRIBUTOS 
export const TRIBUTO = {
    IGV: 1,
    IVAP: 2,
    ISC: 3,
    ICBPER: 4,
    EXPORTACION: 5,
    GRATUITO: 6,
    EXONERADO: 7,
    INAFECTO: 8,
    OTROS: 9,
}

//Ajuste de decimales -- documentacion: https://developer.mozilla.org/es/docs/Web/JavaScript/Referencia/Objetos_globales/Math/floor
export const decimalAdjust = function (type, value, exp) {
    // Si el exp no está definido o es cero...
    if (typeof exp === "undefined" || +exp === 0) {
        return Math[type](value);
    }
    value = +value;
    exp = +exp;
    // Si el valor no es un número o el exp no es un entero...
    if (isNaN(value) || !(typeof exp === "number" && exp % 1 === 0)) {
        return NaN;
    }
    // Shift
    value = value.toString().split("e");
    value = Math[type](+(value[0] + "e" + (value[1] ? +value[1] - exp : -exp)));
    // Shift back
    value = value.toString().split("e");
    return +(value[0] + "e" + (value[1] ? +value[1] + exp : exp));
}

  /** Redondeo decimal
   * Numero, numero de redondeo--- ejemplo round(15.33656, 2)
   * @param {Float} value 
   * @param {Int} exp 
   */
export const round = function(value, exp) {
    return decimalAdjust('round', value, -exp);
};
	// Redondeo hacia abajo
export const floor = function(value, exp) {
    return decimalAdjust('floor', value, -exp);
};
	// Redondeo hacia arriba
export const ceil = function(value, exp) {
    return decimalAdjust('ceil', value, -exp);
};

export const loadLogoByRUC = async(RUC) => {
    const response = await fetch(`/api/empresas/Logos/traer/${RUC}`);
    const data = response
    return new Promise(resolve => {
      let img = new Image();
      img.onload = () => resolve(img);
      img.crossOrigin = "anonymous";
      // img.style.height = "40px";
      // img.style.width = "40px";
      console.log("getLogos ",data)
      img.src = data.url
    });
  }
  
  export const loadImagePublic = (url)=> {
    return new Promise(resolve => {
      let img = new Image();
      img.onload = () => resolve(img);
      img.crossOrigin = "anonymous";
      img.src = url;
      console.log(img);
    });
  }