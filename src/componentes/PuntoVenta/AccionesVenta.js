import React from 'react';

const AccionesVenta = () => (
  <div className="d-flex flex-column align-items-center">
    <button className="btn btn-teal btn-lg mb-3" style={{width: '180px', fontWeight: 'bold'}}>PAGAR</button>
    <div className="d-flex justify-content-center mb-2">
      <button className="btn btn-outline-info mx-1">Ticket</button>
      <button className="btn btn-outline-info mx-1">A4</button>
      <button className="btn btn-outline-info mx-1">A5</button>
    </div>
    <button className="btn btn-success btn-lg" style={{width: '180px', fontWeight: 'bold'}}>NUEVA VENTA</button>
  </div>
);

export default AccionesVenta; 