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