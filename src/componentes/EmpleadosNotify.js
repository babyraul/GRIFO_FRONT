import Noty from "noty";
import "../../node_modules/noty/lib/noty.css";
import "../../node_modules/noty/lib/themes/bootstrap-v4.css";

export function notificationSuccess() {
  new Noty({
    type: "success",
    theme: "bootstrap-v4",
    layout: "topCenter",
    text: "Cambios realizados con éxito!! (Redireccionando...)",
    timeout: 3000
  }).show();
}

export function notificationAdd() {
  new Noty({
    type: "success",
    theme: "bootstrap-v4",
    layout: "topCenter",
    text: "Empleado agregado con éxito!! (Redireccionando...)",
    timeout: 3000
  }).show();
}

export function notificationError() {
  new Noty({
    type: "warning",
    theme: "bootstrap-v4",
    layout: "topCenter",
    text: "Datos invalidos",
    timeout: 1500
  }).show();
}

export function notificationSuspender() {
  new Noty({
    type: "info",
    theme: "bootstrap-v4",
    layout: "topCenter",
    text: "Empleado suspendido satisfactoriamente!! (Redireccionando...)",
    timeout: 3000
  }).show();
}

export function notificationDarDeBaja() {
  new Noty({
    type: "error",
    theme: "bootstrap-v4",
    layout: "topCenter",
    text: "Empleado deshabilitado!! (Redireccionando...)",
    timeout: 3000
  }).show();
}

export function notificationDarDeAlta() {
  new Noty({
    type: "success",
    theme: "bootstrap-v4",
    layout: "topCenter",
    text: "Empleado reactivado con éxito!! (Redireccionando...)",
    timeout: 3000
  }).show();
}
