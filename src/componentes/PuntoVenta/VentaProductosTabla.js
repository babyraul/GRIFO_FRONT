import React from 'react';

const VentaProductosTabla = () => (
  <div className="bg-white rounded p-2 mb-3" style={{border: '1px solid #1b8c8e'}}>
    <div className="d-flex mb-2">
      <button className="btn btn-link flex-fill font-weight-bold" style={{color: '#fff', background: '#1b8c8e'}}>FACTURA</button>
      <button className="btn btn-link flex-fill font-weight-bold" style={{color: '#1b8c8e'}}>BOLETA</button>
      <button className="btn btn-link flex-fill font-weight-bold" style={{color: '#1b8c8e'}}>VALE</button>
    </div>
    <table className="table table-sm mb-2">
      <thead className="thead-dark">
        <tr>
          <th>Producto</th>
          <th className="text-right">Cant.</th>
          <th className="text-right">Precio</th>
          <th className="text-right">Total</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>GASOHOL 90</td>
          <td className="text-right">100</td>
          <td className="text-right">12.50</td>
          <td className="text-right font-weight-bold">1,250.00</td>
        </tr>
        <tr>
          <td>DIESEL B5</td>
          <td className="text-right">150</td>
          <td className="text-right">10.80</td>
          <td className="text-right font-weight-bold">1,620.00</td>
        </tr>
        <tr>
          <td>GASOHOL 95</td>
          <td className="text-right">80</td>
          <td className="text-right">13.20</td>
          <td className="text-right font-weight-bold">1,056.00</td>
        </tr>
      </tbody>
    </table>
    <div className="d-flex justify-content-between">
      <div>
        <div>Gravada: <span className="ml-2">3,926.00</span></div>
        <div>Igv: <span className="ml-4">706.68</span></div>
      </div>
      <div className="text-right">
        <div className="font-weight-bold">Total: <span style={{fontSize: '1.3em'}}>4,632.68</span></div>
      </div>
    </div>
  </div>
);

export default VentaProductosTabla; 