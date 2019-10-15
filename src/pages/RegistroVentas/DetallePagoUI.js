import React from "react";
import "./styles/DetallePago.css";

const DetallePagoUI = props => {
  return (
    <>
      <div>
        <div class="detalle__pago">
          <div class="items__detalle__pago">
            {props.IdTipoPago === 1 && (
              <button className="btn btn-success item__detalle__pago">
                Efectivo
              </button>
            )}
            {props.IdTipoPago === 2 && (
              <button className="btn btn-danger item__detalle__pago">
                Master
              </button>
            )}
            {props.IdTipoPago === 3 && (
              <button className="btn btn-primary item__detalle__pago">
                Visa
              </button>
            )}
            {props.IdTipoPago === 4 && (
              <button className="btn btn-success item__detalle__pago">
                American
              </button>
            )}
            {props.IdTipoPago === 5 && (
              <button className="btn btn-info item__detalle__pago">Otro</button>
            )}
            <input
              className="item__detalle__pago"
              type="text"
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
