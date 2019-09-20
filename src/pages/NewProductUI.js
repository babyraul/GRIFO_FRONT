import React from "react";
import SelectSearch from "react-select-search";
import "../pages/styles/SelectSearch.css";
import { Link } from "react-router-dom";
import "./styles/NewProduct.css";

function listSegmentos(segmentos) {
  return segmentos.map(segmento => {
    return { name: segmento.Descripcion, value: segmento.IdSegmento };
  });
}

function listFamilias(familias) {
  return familias.map(familia => {
    return { name: familia.Descripcion, value: familia.IdFamilia };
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
    <>
      <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
        <li className="nav-item">
          <a
            className="nav-link active"
            id="pills-home-tab"
            data-toggle="pill"
            href="#pills-home"
            role="tab"
            aria-controls="pills-home"
            aria-selected="true"
          >
            Detalles
          </a>
        </li>
        <li className="nav-item">
          <a
            className="nav-link"
            id="pills-profile-tab"
            data-toggle="pill"
            href="#pills-profile"
            role="tab"
            aria-controls="pills-profile"
            aria-selected="false"
          >
            Clasificación general
          </a>
        </li>
        <li className="nav-item">
          <a
            className="nav-link"
            id="pills-contact-tab"
            data-toggle="pill"
            href="#pills-contact"
            role="tab"
            aria-controls="pills-contact"
            aria-selected="false"
          >
            Clasificación de la SUNAT
          </a>
        </li>
      </ul>
      <form onSubmit={props.envionewproducto}>
        <div className="tab-content" id="pills-tabContent">
          <div
            className="tab-pane fade show active"
            id="pills-home"
            role="tabpanel"
            aria-labelledby="pills-home-tab"
          >
            <div>
              <input
                type="text"
                name="IdEmpresa"
                value={props.IdEmpresa}
                type="hidden"
              />
              <div className="form-group">
                <label>Nombre</label>
                <input
                  type="text"
                  name="Nombre"
                  autoFocus
                  value={props.producto.Nombre}
                  onChange={props.escribirnombre}
                  className="form-control"
                  required
                />
              </div>
              <div className="form-group">
                <label>Código de Barras</label>
                <input
                  type="text"
                  name="CodigoBarra"
                  value={props.producto.CodigoBarra}
                  onChange={props.escribircodigobarras}
                  className="form-control"
                  required
                />
              </div>
              <div className="form-group">
                <label>Descripción</label>
                <textarea
                  name="Descripcion"
                  value={props.producto.Descripcion}
                  onChange={props.escribirdescripcion}
                  className="form-control"
                  rows="3"
                />
              </div>
              <div className="form-group">
                <label>Stock Mínimo</label>
                <input
                  type="text"
                  name="StockMinimo"
                  value={props.producto.StockMinimo}
                  onChange={props.handleStockMinimo}
                  className="form-control"
                  required
                />
              </div>
            </div>
          </div>
          <div
            className="tab-pane fade"
            id="pills-profile"
            role="tabpanel"
            aria-labelledby="pills-profile-tab"
          >
            <div>
              <div className="form-group">
                <div>
                  <div className="row">
                    <div className="col-2">
                      <label>Unidad de Medida</label>
                    </div>
                    <div className="col-10">
                      <SelectSearch
                        name="IdUnidad"
                        value={props.producto.IdUnidad}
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
                      <label>Tipo de Existencia</label>
                    </div>
                    <div className="col-10">
                      <SelectSearch
                        name="IdTipoExistencia"
                        value={props.producto.IdTipoExistencia}
                        onChange={props.seleccionartipoexistencia}
                        options={listTipoExistencias(props.tipoexistencia)}
                        className="select-search-box"
                        placeholder="Selecciona"
                        required
                      />
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-2">
                      <label>Tipo de Afectación</label>
                    </div>
                    <div className="col-10">
                      <SelectSearch
                        name="IdAfectacionIgv"
                        value={props.producto.IdAfectacionIgv}
                        onChange={props.seleccionarafectacion}
                        options={listTipoAfectaciones(props.tipoafectacion)}
                        className="select-search-box"
                        placeholder="Selecciona"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="tab-pane fade"
            id="pills-contact"
            role="tabpanel"
            aria-labelledby="pills-contact-tab"
          >
            <div>
              <div className="form-group mr-5">
                <div className="row">
                  <div className="col-2">
                    <label>Segmento</label>
                  </div>
                  <div className="col-10">
                    <label
                      type="text"
                      value={props.producto.IdSegmento}
                      readOnly
                      className="mb-3"
                    >
                      {props.clasificacionSunat.Segmento}
                    </label>
                    {/* <SelectSearch
                      value={props.producto.IdSegmento}
                      onChange={props.seleccionarsegmento}
                      options={listSegmentos(props.segmentos)}
                      className="select-search-box"
                      placeholder="Selecciona"
                      readOnly
                    /> */}
                  </div>
                </div>
                <div className="row">
                  <div className="col-2">
                    <label>Familias</label>
                  </div>
                  <div className="col-10">
                    <label
                      type="text"
                      value={props.clasificacionSunat.IdFamilia}
                      readOnly
                      className="mb-3"
                    >
                      {props.clasificacionSunat.Familia}
                    </label>
                    {/* <SelectSearch
                      value={props.producto.IdFamilia}
                      onChange={props.seleccionarfamilia}
                      options={listFamilias(props.familias)}
                      className="select-search-box"
                      placeholder="Selecciona"
                      readOnly
                    /> */}
                  </div>
                </div>
                <div className="row">
                  <div className="col-2">
                    <label>Clase</label>
                  </div>
                  <div className="col-10">
                    <label
                      type="text"
                      value={props.clasificacionSunat.IdClase}
                      readOnly
                      className="mb-3"
                    >
                      {props.clasificacionSunat.Clase}
                    </label>
                    {/* <SelectSearch
                      value={props.producto.IdClase}
                      onChange={props.seleccionarclase}
                      options={listClases(props.clases)}
                      className="select-search-box"
                      placeholder="Selecciona"
                      readOnly
                    /> */}
                  </div>
                </div>{" "}
                <div className="row">
                  <div className="col-2">
                    <label>Commodity</label>
                  </div>
                  <div className="col-10">
                    <label
                      type="text"
                      value={props.clasificacionSunat.IdCommodity}
                      readOnly
                      className="mb-3"
                    >
                      {props.clasificacionSunat.Commodity}
                    </label>
                  </div>
                </div>
                <div className="row">
                  <div className="col-2">
                    <label>Osce</label>
                  </div>
                  <div className="col-10">
                    <label
                      type="text"
                      value={props.clasificacionSunat.IdProductoOsce}
                      readOnly
                      className="mb-3"
                    >
                      {props.clasificacionSunat.ProductoOsce}
                    </label>
                  </div>
                </div>
                <div className="row">
                  <div className="col-2">
                    <label>Commodity</label>
                  </div>
                  <div className="col-3">
                    <input
                      type="text"
                      value={props.busquedaPorCommodity}
                      onChange={props.handleOnChangeBusquedaCommodity}
                      className="form-control"
                    ></input>
                  </div>
                  <div className="col-1" align="left">
                    <button
                      onClick={props.buscarPorCommodity}
                      className="btn btn-outline-primary"
                    >
                      Busca
                    </button>
                  </div>
                  <div className="col-6">
                    <SelectSearch
                      name="IdCommodity"
                      value={props.producto.IdCommodity}
                      onChange={props.seleccionarcommodity}
                      options={listCommodities(props.commodities)}
                      className="select-search-box"
                      placeholder="Selecciona"
                      required
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col-2">
                    <label>Osce</label>
                  </div>

                  <div className="col-3">
                    <input
                      type="text"
                      value={props.busquedaOsce}
                      onChange={props.handleOnChangeBusquedaOsce}
                      className="form-control"
                    ></input>
                  </div>
                  <div className="col-1" align="left">
                    <button
                      className="btn btn-outline-primary"
                      onClick={props.buscarPorOsce}
                    >
                      Busca
                    </button>
                  </div>
                  <div className="col-6">
                    <SelectSearch
                      name="IdProductoOsce"
                      value={props.producto.IdProductoOsce}
                      onChange={props.seleccionarosce}
                      options={listProductosOsce(props.osces)}
                      className="select-search-box"
                      placeholder="Selecciona"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="contenedor_modal">
          <div align="right">
            <Link
              className="btn btn-secondary mr-3"
              to="/productos"
              onClick={props.closeModal}
            >
              Cancelar
            </Link>
            <button type="submit" className="btn btn-primary mr-3">
              Guardar, ver Presentaciones y Precios
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default NewProductUI;
