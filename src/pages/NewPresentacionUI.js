import React from "react";
import SelectSearch from "react-select-search";
import "./styles/SelectSearch.css";
import { Link } from "react-router-dom";

const NewPresentacionUI = () => {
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
          <label for="basic-url">Nueva Presentación</label>

          <div className="form-group">
            <input
              type="text"
              className="form-control"
              placeholder="Nombre de la Presentación"
              aria-describedby="basic-addon3"
            />
          </div>
          <div className="form-group">
            <label>Descripción</label>
            <textarea className="form-control" rows="3" />
          </div>

          <div className="row">
            <div className="col-2">
              <label for="">Unidad de Medida</label>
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
            <Link to="/presentaciones" className="btn btn-secondary mr-3">
                Cancelar
              </Link>
              <button type="button" class="btn btn-primary">
                Siguiente
              </button>
            </div>
          </div>    
          </div>    
  );
};

export default NewPresentacionUI;
