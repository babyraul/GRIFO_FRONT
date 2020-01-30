import React from "react";
import "./styles/VerDetallesPresentaciones.css";
import ReactExport from "react-data-export";

import {
  BotonGenericoLetrasVerdeClaro
} from "../componentes/Plantillas/Botones";

const ExcelFile = ReactExport.ExcelFile;
const ExcelSheet = ReactExport.ExcelFile.ExcelSheet;
const ExcelColumn = ReactExport.ExcelFile.ExcelColumn;

function listLotes(IdLote, lotes, handleLote) {
  return (
    <select
      name="IdLote"
      onChange={handleLote}
      className="custom-select"
      value={IdLote}
    >
      {lotes.map(lote => {
        return (
          <option key={lote.IdLote} value={lote.IdLote}>
            {lote.Codigo.concat("-", lote.Descripcion)}
          </option>
        );
      })}
    </select>
  );
}

function listUnidades(IdUnidad, unidades, handleUnidad) {
  return (
    <select
      name="IdUnidad"
      onChange={handleUnidad}
      className="custom-select"
      required
      value={IdUnidad}
    >
      {unidades.map(unidad => {
        return (
          <option key={unidad.IdUnidad} value={unidad.IdUnidad}>
            {unidad.Descripcion}
          </option>
        );
      })}
    </select>
  );
}
function listPreciosInactivos(
  NuevoNombrePrecio,
  preciosinactivos,
  handleNuevoNombrePrecio
) {
  return (
    <select
      name="NuevoNombrePrecio"
      onChange={handleNuevoNombrePrecio}
      className="custom-select"
      required
      value={NuevoNombrePrecio}
    >
      {preciosinactivos.map(inactivos => {
        return (
          <option
            key={inactivos.IdPrecioPlantilla}
            value={inactivos.IdPrecioPlantilla}
          >
            {inactivos.Nombre}
          </option>
        );
      })}
    </select>
  );
}
function listMonedas(IdMoneda, monedas, handleMoneda) {
  return (
    <select
      name="IdMoneda"
      onChange={handleMoneda}
      onLoad={handleMoneda}
      className="custom-select"
      required
      value={IdMoneda}
    >
      {monedas.map(moneda => {
        return (
          <option key={moneda.IdMoneda} value={moneda.IdMoneda}>
            {moneda.Abreviatura}
          </option>
        );
      })}
    </select>
  );
}

function getPresentacionData(
  presentacion,
  lotes,
  unidades,
  handleNombre,
  handleDescripcion,
  handleLote,
  handleUnidad,
  handleMedida,
  mensajedeactualizacion,
  handleCodigoBarras
) {
  return (
    <>
      <div>
        <div className="card-body">
          <div className="form-group">
            <input
              name="Nombre"
              autoFocus
              id="nombreVerPresentacion"
              onChange={handleNombre}
              value={presentacion.Nombre}
              className="form-control"
              required
              type="text"
            />
          </div>
          <div className="form-group">
            <label>Descripción</label>
            <textarea
              name="Descripcion"
              onChange={handleDescripcion}
              value={presentacion.Descripcion}
              className="form-control"
              rows="3"
              type="text"
            />
          </div>
          <div className="form-group">
            <label>Código Barras</label>
            <input
              name="Descripcion"
              onChange={handleCodigoBarras}
              value={presentacion.CodigoBarras}
              className="form-control"
              type="text"
            />
          </div>

          <div className="row">
            <div className="col-2">
              <label>Lote de Ingreso</label>
            </div>
            <div className="col-10">
              {listLotes(presentacion.IdLote, lotes, handleLote)}
            </div>
          </div>

          <div className="row">
            <div className="col-2">
              <label>Unidad de Medida</label>
            </div>
            <div className="col-10">
              {listUnidades(presentacion.IdUnidad, unidades, handleUnidad)}
            </div>
          </div>

          <div className="form-group">
            <label>Tipo de Cambio</label>
            <input
              name="TipoCambio"
              onChange={handleMedida}
              value={presentacion.Medida}
              className="form-control"
              aria-describedby="basic-addon3"
              required
              type="text"
            />
          </div>
        </div>
        <div className="card mb-3">
          {mensajedeactualizacion ? (
            <div className="alert alert-success" role="alert">
              {mensajedeactualizacion}
            </div>
          ) : (
            <div></div>
          )}
          <div className="card-body" align="right">
            <BotonGenericoLetrasVerdeClaro type="submit" title="Actualizar Presentación">
              Actualizar
            </BotonGenericoLetrasVerdeClaro>
          </div>
        </div>
      </div>
    </>
  );
}
function listPrecios(
  data,
  onClick,
  onDelete,
  IdPresentacion,
  AfectacionProducto
) {
  return data.map(precio => {
    return (
      <>
        <tr key={precio.IdPrecio}>
          <td>{precio.Nombre}</td>
          <td>{precio.Precio.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2})}</td>
          {AfectacionProducto && <td>{parseFloat(precio.PrecioIGV).toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2})}</td>}
          <td>{precio.Abreviatura}</td>
          <td>{precio.Cantidad}</td>
          <td>
            <button
              type="button"
              className="boton__outline-pequeno--y  mr-3 pr-2"
              onClick={onClick(precio.IdPrecio, IdPresentacion)}
              data-toggle="collapse"
              href="#multiCollapseExample2"
              role="button"
              aria-expanded="false"
              aria-controls="multiCollapseExample2"
            >
              <i className="fa fa-edit"></i>
            </button>
            <button
              type="button"
              className="boton__outline-pequeno--r"
              onClick={onDelete(precio.IdPrecio)}
            >
             <i class="fas fa-trash-alt"></i>
            </button>
          </td>
        </tr>
      </>
    );
  });
}

function VerDetallesPresentacionUI(props) {
  return (
    <>
      <ul className="nav nav-tabs mb-3" id="pills-tab" role="tablist">
        <li className="nav-item">
          <a
            className="nav-link active"
            id="pills-present-tab"
            data-toggle="pill"
            href="#pills-present"
            role="tab"
            aria-controls="pills-home"
            aria-selected="true"
          >
            PRESENTACIÓN {props.presentacion.Nombre}
          </a>
        </li>
        <li className="nav-item">
          <a
            className="nav-link"
            id="pills-precios-tab"
            data-toggle="pill"
            href="#pills-precios"
            role="tab"
            aria-controls="pills-profile"
            aria-selected="false"
          >
            LISTA DE PRECIOS
          </a>
        </li>
        <li className="nav-item">
          <a
            className="nav-link"
            id="pills-nuevo-precio-tab"
            data-toggle="pill"
            href="#pills-nuevo-precio"
            role="tab"
            aria-controls="pills-contact"
            aria-selected="false"
          >
            NUEVO PRECIO
          </a>
        </li>
      </ul>
      <div className="modal-contenedor">
        <div className="tab-content" id="pills-tabContent">
          <div
            className="tab-pane fade show active"
            id="pills-present"
            role="tabpanel"
            aria-labelledby="pills-present-tab"
          >
            <form onSubmit={props.actualizarPresentacion}>
              {getPresentacionData(
                props.presentacion,
                props.lotes,
                props.unidades,
                props.handleNombre,
                props.handleDescripcion,
                props.handleLote,
                props.handleUnidad,
                props.handleMedida,
                props.mensajedeactualizacion,
                props.handleCodigoBarras
              )}
            </form>
          </div>
          <div
            className="tab-pane fade"
            id="pills-precios"
            role="tabpanel"
            aria-labelledby="pills-precios-tab"
          >
            <div className="card-body">
              <div align="right" className="mb-1 mr-3">
                <button
                   className="boton__Rojo"
                   title="Descargar PDF"
                  onClick={props.pdfViewer(
                    props.nombreProducto,
                    props.presentacion.Nombre
                  )}
                >
                  {<i className="fas fa-file-pdf"></i>}
                </button>
                <ExcelFile
                  element={
                    <button type="button" 
                    className="boton__verdeOscuro"
                    title="Descargar datos en EXCEL">
                      <i className="fas fa-file-excel"></i>
                    </button>
                  }
                  filename={
                    "Reporte_Precios_" +
                    props.nombreProducto +
                    "_" +
                    props.presentacion.Nombre
                  }
                >
                  <ExcelSheet
                    data={props.precios}
                    name={"Precios de " + props.presentacion.Nombre}
                  >
                    <ExcelColumn label="Nombre del Precio" value="Nombre" />
                    <ExcelColumn label="Precio" value="Precio" />
                    <ExcelColumn label="IGV" value="IGV" />
                    <ExcelColumn label="Moneda" value="Abreviatura" />
                  </ExcelSheet>
                </ExcelFile>
              </div>
              <table id="precios-to-xls" className="table table-hover">
                <thead>
                  <tr>
                    <th scope="col">Nombre</th>
                    <th scope="col">Precio sin IGV</th>
                    {props.AfectacionProducto && (
                      <th scope="col">Precio con IGV</th>
                    )}
                    <th scope="col">Moneda</th>
                    <th scope="col">Cantidad</th>
                    <th scope="col"></th>
                  </tr>
                </thead>
                <tbody>
                  {listPrecios(
                    props.precios,
                    props.onClick,
                    props.handleOnDeletePrecio,
                    props.presentacion.IdPresentacion,
                    props.AfectacionProducto
                  )}
                </tbody>
              </table>

              <form onSubmit={props.actualizarPrecio}>
                <div
                  className="collapse multi-collapse"
                  id="multiCollapseExample2"
                >
                  <div className="form-group row">
                    <div className="col-2">
                      <label>Nombre</label>
                    </div>
                    <div className="col-10">
                      <input
                        name="NombrePrecio"
                        onChange={props.handleNombrePrecio}
                        value={props.precio.NombrePrecio}
                        className="form-control"
                        readOnly
                        type="text"
                      />
                    </div>
                  </div>
                  <div className="form-group row mt-3">
                    <div className="col-2">
                      <label>Precio sin IGV</label>
                    </div>
                    <div className="col-10">
                      <input
                        name="Precio"
                        onChange={props.handlePrecio}
                        value={props.precio.Precio && props.precio.Precio.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2})}
                        className="form-control"
                        required
                        type="text"
                      />
                    </div>
                  </div>
                  {props.AfectacionProducto ? (
                    <div className="form-group row mt-3">
                      <div className="col-2">
                        <label>Precio con IGV</label>
                      </div>
                      <div className="col-10">
                        <input
                          name="PrecioIGV"
                          onChange={props.handlePrecioIGV}
                          value={props.PrecioIGV && props.PrecioIGV.toLocaleString("en", {minimumFractionDigits: 2,maximumFractionDigits: 2})}
                          className="form-control"
                          required
                          type="text"
                        />
                      </div>
                    </div>
                  ) : (
                    <div></div>
                  )}
                  <div className="form-group row mt-3">
                    <div className="col-2">
                      <label>Porcentaje</label>
                    </div>
                    <div className="col-10">
                      <input
                        name="PorcentajePrecio"
                        onChange={props.handlePorcentaje}
                        value={props.precio.Porcentaje}
                        className="form-control"
                        type="text"
                      />
                    </div>
                  </div>

                  <div className="form-group row mt-3">
                    <div className="col-2">
                      <label>Cantidad</label>
                    </div>
                    <div className="col-10">
                      <input
                        name="CantidadPrecio"
                        onChange={props.handleCantidad}
                        value={props.precio.Cantidad}
                        className="form-control"
                        type="text"
                      />
                    </div>
                  </div>
                  <div className="form-group row">
                    <div className="col-2">
                      <label>Moneda</label>
                    </div>
                    <div className="col-10">
                      {listMonedas(
                        props.precio.IdMoneda,
                        props.monedas,
                        props.handleMoneda
                      )}
                    </div>
                  </div>
                  <div className="form-group row">
                    <div className="col-2">
                      <label>Observaciones</label>
                    </div>
                    <div className="col-10">
                      <textarea
                        name="Observaciones"
                        value={props.precio.Observaciones}
                        onChange={props.handleObservacionesPrecio}
                        className="form-control"
                        rows="3"
                        type="text"
                      />
                    </div>
                  </div>
                  {props.mensajedeactualizacionprecio && (
                    <div className="alert alert-success" role="alert">
                      {props.mensajedeactualizacionprecio}
                    </div>
                  )}
                  <div align="right">
                    <BotonGenericoLetrasVerdeClaro
                      type="submit"
                      value="Actualizar"
                      title="Actualizar Precio"
                    >Actualizar</BotonGenericoLetrasVerdeClaro>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div
            className="tab-pane fade card-body"
            id="pills-nuevo-precio"
            role="tabpanel"
            aria-labelledby="pills-nuevo-precio-tab"
          >
            <div className="form-group row">
              <div className="col-2">
                <label>Nombre</label>
              </div>
              <div className="col-10">
                {listPreciosInactivos(
                  props.NuevoNombrePrecio,
                  props.preciosinactivos,
                  props.handleNuevoNombrePrecio
                )}

                {/* <input
                  name="NombrePrecio"
                  onChange={props.handleNuevoNombrePrecio}
                  value={props.NuevoNombrePrecio}
                  className="form-control"
                  required
                  type="text"
                />*/}
              </div>
            </div>
            <form onSubmit={props.handleSubmitNewPrecio}>
              <div className="form-group row mt-3">
                <div className="col-2">
                  <label>Precio sin IGV</label>
                </div>
                <div className="col-10">
                  <input
                    name="NuevoPrecio"
                    onChange={props.handleNuevoPrecio}
                    value={props.NuevoPrecio}
                    className="form-control"
                    required
                    type="text"
                  />
                </div>
              </div>
              {props.AfectacionProducto && (
                <div className="form-group row mt-3">
                  <div className="col-2">
                    <label>Precio con IGV</label>
                  </div>
                  <div className="col-10">
                    <input
                      name="NuevoPrecioIGV"
                      onChange={props.handleNuevoPrecioIGV}
                      value={props.NuevoPrecioIGV}
                      className="form-control"
                      required
                      type="text"
                    />
                  </div>
                </div>
              )}

              <div className="form-group row mt-3">
                <div className="col-2">
                  <label>Porcentaje</label>
                </div>
                <div className="col-10">
                  <input
                    name="NuevoPorcentajePrecio"
                    onChange={props.handleNuevoPorcentaje}
                    value={props.NuevoPorcentaje}
                    className="form-control"
                    type="text"
                  />
                </div>
              </div>

              <div className="form-group row mt-3">
                <div className="col-2">
                  <label>Cantidad</label>
                </div>
                <div className="col-10">
                  <input
                    name="CantidadPrecio"
                    onChange={props.handleNuevaCantidad}
                    value={props.NuevaCantidad}
                    className="form-control"
                    type="text"
                  />
                </div>
              </div>
              <div className="form-group row">
                <div className="col-2">
                  <label>Moneda</label>
                </div>
                <div className="col-10">
                  {listMonedas(
                    props.NuevaIdMoneda,
                    props.monedas,
                    props.handleNuevaMoneda
                  )}
                </div>
              </div>
              <div className="form-group row">
                <div className="col-2">
                  <label>Observaciones</label>
                </div>
                <div className="col-10">
                  <textarea
                    name="Observaciones"
                    value={props.NuevasObservaciones}
                    onChange={props.handleNuevasObservaciones}
                    className="form-control"
                    rows="3"
                    type="text"
                  />
                </div>
              </div>
              {props.mensajenewprecio ? (
                <div className="alert alert-success" role="alert">
                  {props.mensajenewprecio}
                </div>
              ) : (
                <div></div>
              )}
              <div align="right">
                <button
                  type="submit"
                  className="btn btn-primary  mt-3 mb-3 mr-3"
                >
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default VerDetallesPresentacionUI;
