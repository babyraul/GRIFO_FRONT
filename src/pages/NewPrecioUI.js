import React from "react";
import SelectSearch from "react-select-search";
import "./styles/SelectSearch.css";
import { Link } from "react-router-dom";

const NewPrecioUI = () => {
  const options = [
    {
      name:
        "Opcion unohhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh",
      value: "sv"
    },
    { name: "Opcion dos", value: "en" },
    { name: "Opcion tres", value: "fr" }
  ];
  return (
    <div className="container">
          <label >Nuevo Precios</label>

          <div className="form-group">
            <input
              type="text"
              className="form-control"
              placeholder="Nombre del Precio"
              aria-describedby="basic-addon3"
            />
          </div>
          <div className="form-group">
            <label>Descripción</label>
            <textarea className="form-control" rows="3" />
          </div>

          <div className="row">
            <div className="col-2">
              <label>Unidad de Medida</label>
            </div>
            <div className="col-10">
              <SelectSearch
                options={options}
                name="language"
                className="select-search-box"
                placeholder="Selecciona"
              />
            </div>
          </div>

          <div className="card mb-3">
            <div className="card-body" align="right">
            <Link to="/precios" className="btn btn-secondary mr-3">
                Cancelar
              </Link>
              <button type="button" className="btn btn-primary">
                Guardar
              </button>
            </div>
          </div>    
          </div>    
  );
};

export default NewPrecioUI;
