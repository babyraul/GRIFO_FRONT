import {NombresRegex,
  DNIRegex,
  ApellidosRegex,
  TelefonoRegex,
  CelularRegex,
  CorreoRegex} from "./EmpleadosRegexValidator"

export function validarInputsEmpleado(Errores,name,value) {

  //console.log(Errores,name,value)
  switch (name) {
    case 'DNI':
      Errores.DNI=DNIRegex.test(value)
      ? ''
      : 'El Dni debe tener 8 números'
      break;
    case 'Nombres':
      Errores.Nombres=NombresRegex.test(value)
      ? ''
      : 'Los nombres deben empezar con Mayúscula'
      break;
    case 'Apellidos':
      Errores.Apellidos=ApellidosRegex.test(value)
      ? ''
      : 'Los Apellidos deben empezar con Mayúscula'
      break;
    case 'Telefono':
      Errores.Telefono=TelefonoRegex.test(value)
      ? ''
      : 'El numero de Teléfono no debe contener caracteres no numéricos'
      break;
    case 'Celular':
      Errores.Celular=CelularRegex.test(value)
      ? ''
      : 'Formato inválido'
      break;
    case 'Correo':
      Errores.Correo=CorreoRegex.test(value)
      ? ''
      : 'Formato de correo inválido'
      break;
    default:
      break;
  }
}
