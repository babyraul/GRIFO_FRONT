import React from "react";
import SelectSearch from "react-select-search";
import "../pages/styles/SelectSearch.css";
import { Link } from "react-router-dom";

function listSegmentos(segmentos) {
  return segmentos.map(segmento => {
    return { name: segmento.Descripcion, value: segmento.IdSegmento };
  });
}

function listClases(clases) {
  return clases.map(clase => {
    return { name: clase.Descripcion, value: clase.IdClase };
  });
}

function listCommodities(commodities) {
  return commodities.map(commodity => {
    return { name: commodity.Descripcion, value: commodity.IdCommodity };
  });
}
function listProductosOsce(osces) {
  return osces.map(osce => {
    return {
      name: osce.Codigo.concat("-", osce.Descripcion),
      value: osce.IdProductoOsce
    };
  });
}

function listUnidades(unidades) {
  return unidades.map(unidad => {
    return { name: unidad.Descripcion, value: unidad.IdUnidad };
  });
}

function listTipoExistencias(tipoexistencias) {
  return tipoexistencias.map(tipoexistencia => {
    return {
      name: tipoexistencia.Descripcion,
      value: tipoexistencia.IdTipoExistencia
    };
  });
}

function listTipoAfectaciones(afectaciones) {
  return afectaciones.map(afectacion => {
    return {
      name: afectacion.Codigo.concat("-", afectacion.Descripcion),
      value: afectacion.IdAfectacionIgv
    };
  });
}

const NewProductUI = props => {
  return (
    <form>
      <div className="form-group">
        <label>Nombre</label>
        <input
          value={props.nombreproducto}
          onChange={props.escribirnombre}
          className="form-control"
          required
        />
      </div>
      <div className="form-group">
        <label>Descripción</label>
        <textarea
          value={props.descripcionproducto}
          onChange={props.escribirdescripcion}
          className="form-control"
          rows="3"
        />
      </div>

      <div className="form-group">
        <div>
          <div className="row">
            <div className="col-2">
              <label>Unidad de Medida</label>
            </div>
            <div className="col-10">
              <SelectSearch
                value={props.idunidad}
                onChange={props.seleccionarunidad}
                options={listUnidades(props.unidades)}
                name="unidades"
                className="select-search-box"
                placeholder="Selecciona"
              />
            </div>
          </div>
          <div className="row">
            <div className="col-2">
              <label>Tipo de Existencia</label>
            </div>
            <div className="col-10">
              <SelectSearch
                value={props.idtipoexistencia}
                onChange={props.seleccionartipoexistencia}
                options={listTipoExistencias(props.tipoexistencia)}
                name="tipoexistencias"
                className="select-search-box"
                placeholder="Selecciona"
              />
            </div>
          </div>
          <div className="row">
            <div className="col-2">
              <label>Tipo de Afectación</label>
            </div>
            <div className="col-10">
              <SelectSearch
                value={props.idafectacion}
              onChange={props.seleccionarafectacion}
                options={listTipoAfectaciones(props.tipoafectacion)}
                name="afectaciones"
                className="select-search-box"
                placeholder="Selecciona"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="form-group">
        <hr />
        <label>Selecciona la clasificación del producto ante la SUNAT</label>
        <hr />
        <div className="row">
          <div className="col-2">
            <label>Segmento</label>
          </div>
          <div className="col-10">
            <SelectSearch
              value={props.idsegmento}
              onChange={props.seleccionarsegmento}
              options={listSegmentos(props.segmentos)}
              name="segmentos"
              className="select-search-box"
              placeholder="Selecciona"
            />
          </div>
        </div>
        <div className="row">
          <div className="col-2">
            <label>Clase</label>
          </div>
          <div className="col-10">
            <SelectSearch
              value={props.idclase}
              onChange={props.seleccionarclase}
              options={listClases(props.clases)}
              name="clases"
              className="select-search-box"
              placeholder="Selecciona"
            />
          </div>
        </div>
        <div className="row">
          <div className="col-2">
            <label>Commodity</label>
          </div>
          <div className="col-10">
            <SelectSearch
              value={props.idcommodity}
              onChange={props.seleccionarcommodity}
              options={listCommodities(props.commodities)}
              name="commodities"
              className="select-search-box"
              placeholder="Selecciona"
            />
          </div>
        </div>
        <div className="row">
          <div className="col-2">
            <label>Osce</label>
          </div>
          <div className="col-10">
            <SelectSearch
              value={props.idosce}
              onChange={props.seleccionarosce}
              options={listProductosOsce(props.osces)}
              name="osces"
              className="select-search-box"
              placeholder="Selecciona"
            />
          </div>
        </div>
      </div>
      <div className="card">
        <div className="card-body" align="right">
          <button type="button" className="btn btn-secondary mr-3">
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
