import {validacionesRegexr} from "./EmpresasRegexValidator"
  
  export function validarInputsEmpresa(Errores,name,value) {
  
    //console.log(Errores,name,value)
    switch (name) {
      case 'Ruc':
        Errores.Ruc=validacionesRegexr.RucRegex.test(value)
        ? ''
        : '*El Ruc debe tener11 números'
        break;
      default:
        break;
    }
  }
  