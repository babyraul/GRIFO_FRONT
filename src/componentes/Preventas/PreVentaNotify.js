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
    text: `${item.NombreProducto} - ${item.NombrePresentacion} se encuentra sin Stock disponible`,
    timeout: 1500
  }).show();
}
