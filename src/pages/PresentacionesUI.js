import React from "react";
import "./styles/SelectSearch.css";
import { Link } from "react-router-dom";

function listPresentaciones(data) {
  return data.map(presentacion => {
    return (
      <tr key={presentacion.IdPresentacion}>
        <td>{presentacion.Codigo}</td>
        <td>{presentacion.NombreProd}</td>
        <td>{presentacion.NombrePres}</td>
        <td>{presentacion.Descripcion}</td>
        <td>{presentacion.TipoCambio}</td>
      </tr>
    );
  });
}

const PresentacionesUI = (props) => {
  const data = props.data;
  return (
    <div className="container">
      <table className="table table-hover">
        <thead>
          <tr>
            <th scope="col">Código del Producto</th>
            <th scope="col">Producto</th>
            <th scope="col">Presentación</th>
            <th scope="col">Unidad de Medida</th>
            <th scope="col">Tipo Cambio</th>
          </tr>
        </thead>
        <tbody>{listPresentaciones(data)}</tbody>
      </table>

      <div className="card mb-3">
        <div className="card-body" align="right">
          <Link to="/presentaciones/new" className="btn btn-primary">
            Nueva Presentacion
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PresentacionesUI;
