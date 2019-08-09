import React from "react";
import "./styles/SelectSearch.css";
import { Link } from "react-router-dom";

const PresentacionesUI = () => {
  return (
    <div className="container">
      <table className="table table-hover">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Nombre</th>
            <th scope="col">Unidad de Medida</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">1</th>
            <td>Mark</td>
            <td>Otto</td>
          </tr>
          <tr>
            <th scope="row">2</th>
            <td>Jacob</td>
            <td>Thornton</td>
          </tr>
          <tr>
            <th scope="row">3</th>
            <td colSpan="2">Larry the Bird</td>
          </tr>
        </tbody>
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
