import React from "react";
import SelectSearch from "react-select-search";
import "./styles/SelectSearch.css";
import { Link } from "react-router-dom";

function listUnidades(unidades) {
  return unidades.map(unidad => {
    return { name: unidad.Descripcion, value: unidad.IdUnidad };
  });
}

const NewPresentacionUI = (props) => {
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
      <div className="form-group mt-3">
        <label for="basic-url">Producto</label>
      </div>
      <label for="basic-url">Nueva Presentación</label>
      <div className="form-group">
        <input
          type="text"
          className="form-control"
          placeholder="Escribe el nombre de la Presentación"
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
                name="IdUnidad"
                value={props.IdUnidad}
                onChange={props.seleccionarunidad}
                options={listUnidades(props.unidades)}
                className="select-search-box"
                placeholder="Selecciona"
                required
              />
            </div>
          </div>

      <div className="row">
        <div className="col-2">
          <label for="">Lote de ingreso</label>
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
