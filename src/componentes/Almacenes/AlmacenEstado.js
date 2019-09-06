import React from "react";
import "../styles/Almacen.css";
import { notificationDarDeAlta, notificationDarDeBaja } from "./AlmacenNotify";
import { confirmAlert } from "react-confirm-alert";

function DarBajaAlmacen(IdAlmacen, Nombre, history) {
  confirmAlert({
    title: `¿Dar de baja definitivamente al Almacén: "${Nombre}"?`,
    buttons: [
      {
        label: "Sí",
        onClick: () => {
          notificationDarDeBaja();
          fetch(`/api/almacenes/AlmacenDelete/${IdAlmacen}`);
          history.push("/almacenes");
        }
      },
      {
        label: "No"
      }
    ]
  });
}

function DarAltaAlmacen(IdAlmacen, Nombre, history) {
  confirmAlert({
    title: `¿Dar de Alta al Almacén: "${Nombre}"?`,
    buttons: [
      {
        label: "Sí",
        onClick: () => {
          notificationDarDeAlta();
          fetch(`/api/almacenes/AlmacenAlta/${IdAlmacen}`);
          history.push("/almacenes");
        }
      },
      {
        label: "No"
      }
    ]
  });
}

export function CambiarEstadoAlmacen(Estado, IdAlmacen, Nombre, history) {
  switch (Estado) {
    case "Inactivo":
      return (
        <React.Fragment>
            <button
              className="ml-2 btn btn-success ml-2 mr-2"
              onClick={() => DarAltaAlmacen(IdAlmacen, Nombre, history)}
            >
              Dar de Alta<i className="ml-1 fa fa-check-square"></i>
            </button>
        </React.Fragment>
      );
    default:
      return (
        <React.Fragment>
            <button
              className="ml-2 btn btn-danger"
              onClick={() => DarBajaAlmacen(IdAlmacen, Nombre, history)}
            >
              Dar de Baja<i className="ml-1 fa fa-trash"></i>
            </button>
        </React.Fragment>
      );
  }
}
