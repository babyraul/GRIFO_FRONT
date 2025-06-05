import React from 'react';

const ClienteBusqueda = () => (
  <div className="d-flex mb-3">
    <input type="text" className="form-control mr-2" placeholder="9999999999" style={{maxWidth: '200px'}} />
    <button className="btn btn-secondary mr-2">Buscar</button>
    <input type="text" className="form-control" placeholder="PLACA" style={{maxWidth: '200px'}} />
  </div>
);

export default ClienteBusqueda; 