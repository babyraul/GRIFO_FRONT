import React from 'react';

const PagoDetalle = () => (
  <div className="bg-white rounded p-3 mb-3" style={{border: '1px solid #1b8c8e'}}>
    <div className="d-flex justify-content-between align-items-center mb-2">
      <span className="font-weight-bold">TOTAL PAGADO:</span>
      <span className="font-weight-bold">S/ 0.00</span>
    </div>
    <div className="form-group mb-2">
      <label className="mb-1">Orden Compra:</label>
      <input type="text" className="form-control" />
    </div>
    <div className="form-group mb-2">
      <label className="mb-1">Guia Remision:</label>
      <input type="text" className="form-control" />
    </div>
    <div className="form-group mb-2">
      <label className="mb-1">Observaciones:</label>
      <input type="text" className="form-control" />
    </div>
  </div>
);

export default PagoDetalle; 