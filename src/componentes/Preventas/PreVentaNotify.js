import Noty from "noty";
import "../../../node_modules/noty/lib/noty.css";
import "../../../node_modules/noty/lib/themes/bootstrap-v4.css";

export function notificationPrecioCosto(item) {
  new Noty({
    type: "warning",
    theme: "bootstrap-v4",
    layout: "topCenter",
    text: `${item.mensaje}`,
    timeout: 1500
  }).show();
}

export function notificationStock0(item) {
  new Noty({
    type: "warning",
    theme: "bootstrap-v4",
    layout: "topCenter",
    text: `${item.NombreProducto} - ${item.NombrePresentacion} SE ENCUENTRA SIN STOCK DISPONIBLE`,
    timeout: 1500
  }).show();
}

export function notificationFacturaRUC() {
  new Noty({
    type: "warning",
    theme: "bootstrap-v4",
    layout: "topCenter",
    text: `INGRESAR PRIMERO UN RUC VÁLIDO REGISTRADO EN EL SISTEMA EN "DATOS DE CLIENTE"`,
    timeout: 2000
  }).show();
}

export function notificationBoletaValeDNI() {
  new Noty({
    type: "warning",
    theme: "bootstrap-v4",
    layout: "topCenter",
    text: `INGRESAR PRIMERO UN DNI VÁLIDO REGISTRADO (o 99999999) EN EL SISTEMA EN "DATOS DE CLIENTE"`,
    timeout: 2000
  }).show();
}

export function notificationClienteNoExiste() {
  new Noty({
    type: "warning",
    theme: "bootstrap-v4",
    layout: "topCenter",
    text: `EL CLIENTE INGRESADO NO EXISTE EN EL SISTEMA, PUEDE INGRESARLO CON EL BOTON +`,
    timeout: 2000
  }).show();
}

export function notificationStockSinComprobante() {
  new Noty({
    type: "warning",
    theme: "bootstrap-v4",
    layout: "topCenter",
    text: `STOCK SOLO DISPONIBLE CON VALE`,
    timeout: 2000
  }).show();
}