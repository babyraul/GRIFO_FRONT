import React from "react";
import SelectSearch from "react-select-search";
import "../pages/styles/SelectSearch.css";
import { Link } from "react-router-dom";


function listSegmentos(segmentos) {
  return segmentos.map(segmento => {
    return { name: segmento.Descripcion , value: segmento.IdSegmento }
  });
}
function listUnidades(unidades) {
  return unidades.map(unidad => {
    return { name: unidad.Descripcion , value: unidad.IdUnidad }
  });
}

function listTipoExistencias(tipoexistencias) {
  return tipoexistencias.map(tipoexistencia => {
    return { name: tipoexistencia.Descripcion , value: tipoexistencia.IdTipoExistencia }
  });
}

function listTipoAfectaciones(afectaciones) {
  return afectaciones.map(afectacion => {
    return { name: afectacion.Codigo.concat('-',afectacion.Descripcion) , value: afectacion.IdAfectacionIgv }
  });
}

const NewProductUI = (props) => {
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
    <form>
      <div className="form-group">
        <label>Nombre</label>
        <input className="form-control" required />
      </div>
      <div className="form-group">
        <label>Descripción</label>
        <textarea className="form-control" rows="3" />
      </div>

      <div className="form-group">
        <div>
          <div className="row">
            <div className="col-2">
              <label for="">Unidad de Medida</label>
            </div>
            <div className="col-10">
              <SelectSearch
                options={listUnidades(props.unidades)}
                name="language"
                className="select-search-box"
                placeholder="Selecciona"
              />
            </div>
          </div>
          <div className="row">
            <div className="col-2">
              <label for="">Tipo de Existencia</label>
            </div>
            <div className="col-10">
              <SelectSearch
                options={listTipoExistencias(props.tipoexistencia)}
                name="language"
                className="select-search-box"
                placeholder="Selecciona"
              />
            </div>
          </div>
          <div className="row">
            <div className="col-2">
              <label for="">Tipo de Afectación</label>
            </div>
            <div className="col-10">
              <SelectSearch
                options={listTipoAfectaciones(props.tipoafectacion)}
                name="language"
                className="select-search-box"
                placeholder="Selecciona"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="form-group">
        <hr />
        <label htmlFor="">
          Selecciona la clasificación del producto ante la SUNAT
        </label>
        <hr />
        <div className="row">
          <div className="col-2">
            <label for="">Segmento</label>
          </div>
          <div className="col-10">
            <SelectSearch
              options={listSegmentos(props.segmentos)}
              name="language"
              className="select-search-box"
              placeholder="Selecciona"
            />
          </div>
        </div>
        <div className="row">
          <div className="col-2">
            <label for="">Clase</label>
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
        <div className="row">
          <div className="col-2">
            <label for="">Commodity</label>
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
        <div className="row">
          <div className="col-2">
            <label for="">Osce</label>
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
      </div>
      <div class="card">
        <div className="card-body" align="right">
          <button
            type="button"
            class="btn btn-secondary mr-3"
          >
            Cancelar
          </button>
          <Link to="/presentaciones" className="btn btn-primary">
            Guardar y continuar
          </Link>
        </div>
      </div>
      <hr />
    </form>
  );
};

export default NewProductUI;
