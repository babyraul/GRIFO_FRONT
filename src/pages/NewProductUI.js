import React from "react";
import SelectSearch from "react-select-search";
import "../pages/styles/SelectSearch.css";
import { Link } from "react-router-dom";
import './styles/NewProduct.css'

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
      <form onSubmit={props.envionewproducto}>
          <div class="accordion contenedor_modal" id="accordionExample">
            <div class="card">
              <div class="card-header" id="headingOne">
                <h2 class="mb-0">
                  <button
                    class="btn btn-link"
                    type="button"
                    data-toggle="collapse"
                    data-target="#collapseOne"
                    aria-expanded="true"
                    aria-controls="collapseOne"
                  >
                    Datos del Producto
                  </button>
                </h2>
              </div>
              <div
                id="collapseOne"
                class="collapse show"
                aria-labelledby="headingOne"
                data-parent="#accordionExample"
              >
                <div class="card-body">
                  <input
                    name="IdEmpresa"
                    value={props.IdEmpresa}
                    type="hidden"
                  />
                  <div className="form-group">
                    <label>Nombre</label>
                    <input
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
                </div>
              </div>
              <div class="card">
                <div class="card-header" id="headingTwo">
                  <h2 class="mb-0">
                    <button
                      class="btn btn-link collapsed"
                      type="button"
                      data-toggle="collapse"
                      data-target="#collapseTwo"
                      aria-expanded="false"
                      aria-controls="collapseTwo"
                    >
                      Selecciona la clasificación general producto
                    </button>
                  </h2>
                </div>
                <div
                  id="collapseTwo"
                  class="collapse"
                  aria-labelledby="headingTwo"
                  data-parent="#accordionExample"
                >
                  <div class="card-body">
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
                              options={listTipoExistencias(
                                props.tipoexistencia
                              )}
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
                              options={listTipoAfectaciones(
                                props.tipoafectacion
                              )}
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
              </div>
            </div>

            <div class="card">
              <div class="card-header" id="headingThree">
                <h2 class="mb-0">
                  <button
                    class="btn btn-link collapsed"
                    type="button"
                    data-toggle="collapse"
                    data-target="#collapseThree"
                    aria-expanded="false"
                    aria-controls="collapseThree"
                  >
                    Selecciona la clasificación del producto ante la SUNAT
                  </button>
                </h2>
              </div>
              <div
                id="collapseThree"
                class="collapse"
                aria-labelledby="headingThree"
                data-parent="#accordionExample"
              >
                <div class="card-body">
                  <div className="form-group mr-5">
                    <div className="row">
                      <div className="col-2">
                        <label>Segmento</label>
                      </div>
                      <div className="col-10">
                        <SelectSearch
                          value={props.producto.IdSegmento}
                          onChange={props.seleccionarsegmento}
                          options={listSegmentos(props.segmentos)}
                          className="select-search-box"
                          placeholder="Selecciona"
                          required
                        />
                      </div>
                    </div>

                    <div className="row">
                      <div className="col-2">
                        <label>Familias</label>
                      </div>
                      <div className="col-10">
                        <SelectSearch
                          value={props.producto.IdFamilia}
                          onChange={props.seleccionarfamilia}
                          options={listFamilias(props.familias)}
                          className="select-search-box"
                          placeholder="Selecciona"
                          required
                        />
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-2">
                        <label>Clase</label>
                      </div>
                      <div className="col-10">
                        <SelectSearch
                          value={props.producto.IdClase}
                          onChange={props.seleccionarclase}
                          options={listClases(props.clases)}
                          className="select-search-box"
                          placeholder="Selecciona"
                          required
                        />
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-2">
                        <label>Commodity</label>
                      </div>
                      <div className="col-10">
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
                      <div className="col-10">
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
            <div className="card">
              <div className="card-body" align="right">
                <Link className="btn btn-secondary mr-3" to="/productos"  onClick={props.closeModal}>
                  Cancelar
                </Link>
                <button type="submit" className="btn btn-primary mr-3">
                  Guardar, ver Presentaciones y Precios
                </button>
              </div>
            </div>
            <hr />
          </div>
      </form>
    </>
  );
};

export default NewProductUI;
