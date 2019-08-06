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
      <ul className="nav nav-tabs" id="myTab" role="tablist">
        <li className="nav-item">
          <a
            className="nav-link active"
            id="home-tab"
            data-toggle="tab"
            href="#home"
            role="tab"
            aria-controls="home"
            aria-selected="true"
          >
            Presentaciones
          </a>
        </li>
        <li className="nav-item">
          <a
            className="nav-link"
            id="profile-tab"
            data-toggle="tab"
            href="#profile"
            role="tab"
            aria-controls="profile"
            aria-selected="false"
          >
            Precios
          </a>
        </li>
      </ul>
      <div className="tab-content" id="myTabContent">
        <div
          className="tab-pane fade show active"
          id="nuevapresentacion"
          role="tabpanel"
          aria-labelledby="home-tab"
        >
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
        <div
          className="tab-pane fade"
          id="nuevoprecio"
          role="tabpanel"
          aria-labelledby="profile-tab"
        >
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
              <Link to="#nuevapresentacion" className="btn btn-secondary mr-3">
                Cancelar
              </Link>
              <button type="button" class="btn btn-primary">
                Guardar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewPresentacionUI;
