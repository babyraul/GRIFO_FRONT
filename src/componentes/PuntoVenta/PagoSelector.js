import React from 'react';

const PagoSelector = () => (
  <div className="mb-3">
    <div className="btn-group btn-group-toggle d-flex" data-toggle="buttons">
      <label className="btn btn-success flex-fill active">
        <input type="radio" name="pago" defaultChecked />EFECTIVO
      </label>
      <label className="btn btn-outline-success flex-fill">
        <input type="radio" name="pago" />TARJETA
      </label>
      <label className="btn btn-outline-success flex-fill">
        <input type="radio" name="pago" />TRANSFERENCIA
      </label>
      <label className="btn btn-outline-success flex-fill">
        <input type="radio" name="pago" />YAPE
      </label>
    </div>
  </div>
);

export default PagoSelector; 