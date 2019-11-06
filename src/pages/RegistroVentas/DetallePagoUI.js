import React from "react";
import "./styles/DetallePago.css";
import { EFECTIVO, MASTER, VISA, AMERICAN, OTROS } from "../../Global";
const DetallePagoUI = props => {
  return (
    <>
      <div>
        <div class="detalle__pago">
          <div class="items__detalle__pago">
            {props.IdTipoPago === EFECTIVO && (
              <button className="btn btn-success item__detalle__pago">
                Efectivo
              </button>
            )}
            {props.IdTipoPago === MASTER && (
              <button className="btn btn-danger item__detalle__pago">
                Master
              </button>
            )}
            {props.IdTipoPago === VISA && (
              <button className="btn btn-primary item__detalle__pago">
                Visa
              </button>
            )}
            {props.IdTipoPago === AMERICAN && (
              <button className="btn btn-success item__detalle__pago">
                American
              </button>
            )}
            {props.IdTipoPago === OTROS && (
              <button className="btn btn-info item__detalle__pago">Otro</button>
            )}
            <input
              className="item__detalle__pago"
              type="text"
              autoFocus
              placeholder="Monto"
              value={props.Monto}
              onChange={props.handleMontoPago}
            ></input>
            <input
              type="text"
              className="item__detalle__pago"
              placeholder="Ref."
              value={props.Referencia}
              value={props.Referencia}
              onChange={props.handleReferenciaPago}
            ></input>
          </div>
        </div>
      </div>
    </>
  );
};

export default DetallePagoUI;
