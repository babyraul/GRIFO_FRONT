import { GUARDAR_SESION, BORRAR_SESION } from "../actionTypes";

const sinSesion = {
  isLoggedIn: false,
  Nombres: "",
  Apellidos: "",
  Usuario: "Iniciar Sesión",
  IdSucursal: null,
  IdCaja: null,
  IdEmpresa: null,
  IdEmpleado: null,
  Correo: null,
  Permisos: []
};

/**
 * Guardar los datos de sesion del usuario
 */
export default (sesionState = sinSesion, action) => {
  switch (action.type) {
    case GUARDAR_SESION:    return action.payload
    case BORRAR_SESION:     return sinSesion
    default:                return sesionState
  }
}