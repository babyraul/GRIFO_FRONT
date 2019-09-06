import React from "react";
import './styles/VerDetallesPresentaciones.css'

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

function listSucursales(IdSucursal, sucursales, handleSucursal) {
  return (
    <select
      name="IdSucursal"
      onChange={handleSucursal}
      className="custom-select"
      value={IdSucursal}
    >
      {sucursales.map(sucursal => {
        return (
          <option key={sucursal.IdSucursal} value={sucursal.IdSucursal}>
            {sucursal.Nombre}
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
  sucursales, 
  handleSucursal
  
) {
  return (
    <>
      <div className="accordion mt-5" id="accordionExample">
        <div className="card">
          <div className="card-header" id="headingOne">
            <h3 className="mb-0">
              <button
                className="btn btn-link"
                type="button"
                data-toggle="collapse"
                data-target="#collapseOne"
                aria-expanded="true"
                aria-controls="collapseOne"
              >
                PRESENTACIÓN {presentacion.Nombre}
              </button>
            </h3>
          </div>
        </div>
        <div
          id="collapseOne"
          className="collapse show"
          aria-labelledby="headingOne"
          data-parent="#accordionExample"
        >
          <div className="card-body">
            <div className="form-group">
              <input
                name="Nombre"
                autoFocus
                id="nombreVerPresentacion"
                autoFocus
                onChange={handleNombre}
                value={presentacion.Nombre}
                className="form-control"
                required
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
              />
            </div>

            <div className="row mb-3">
              <div className="col-2">
                <label>Sucursales</label>
              </div>
              <div className="col-10">
                {listSucursales(presentacion.IdSucursal, sucursales, handleSucursal)}
              </div>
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
              />
            </div>
          </div>
          <div className="card mb-3">
            {mensajedeactualizacion ? (
              <div class="alert alert-success" role="alert">
                {mensajedeactualizacion}
              </div>
            ) : (
              <div></div>
            )}
            <div className="card-body" align="right">
              <button type="submit" className="btn btn-primary">
                Actualizar
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
function listPrecios(data, onClick) {
  return data.map(precio => {
    return (
      <>
        <tr key={precio.IdPrecio}>
          <td>{precio.Nombre}</td>
          <td>{precio.Precio}</td>
          <td>
            <button
              type="button"
              className="btn btn-outline-primary  mr-1"
              onClick={onClick(precio.IdPrecio)}
              data-toggle="collapse"
              href="#multiCollapseExample2"
              role="button"
              aria-expanded="false"
              aria-controls="multiCollapseExample2"
            >
              Editar
            </button>
          </td>
        </tr>
      </>
    );
  });
}

function VerDetallesPresentacionUI(props) {
  return (
    <div className="modal-contenedor">
      <div>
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
            props.sucursales,
            props.handleSucursal
          )}
        </form>
      </div>
      <div className="card">
        <div className="card-header" id="headingTwo">
          <h3 className="mb-0">
            <button
              className="btn btn-link collapsed"
              type="button"
              data-toggle="collapse"
              data-target="#collapseTwo"
              aria-expanded="false"
              aria-controls="collapseTwo"
            >
              LISTA DE PRECIOS
            </button>
          </h3>
        </div>
      </div>
      <div
        id="collapseTwo"
        className="collapse"
        aria-labelledby="headingTwo"
        data-parent="#accordionExample"
      >
        <div className="card-body">
          <table className="table table-hover">
            <thead>
              <tr>
                <th scope="col">Nombre</th>
                <th scope="col">Precio</th>
                <th scope="col">Opciones</th>
              </tr>
            </thead>
            <tbody>{listPrecios(props.precios, props.onClick)}</tbody>
          </table>
          <form onSubmit={props.actualizarPrecio}>
            <div className="collapse multi-collapse" id="multiCollapseExample2">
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
                    required
                  />
                </div>
              </div>
              <div className="form-group row mt-3">
                <div className="col-2">
                  <label>Precio</label>
                </div>
                <div className="col-10">
                  <input
                    name="Precio"
                    onChange={props.handlePrecio}
                    value={props.precio.Precio}
                    className="form-control"
                    required
                  />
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
                  />
                </div>
              </div>
              {props.mensajedeactualizacionprecio ? (
                <div class="alert alert-success" role="alert">
                  {props.mensajedeactualizacionprecio}
                </div>
              ) : (
                <div></div>
              )}
              <div align="right">
                <input
                  type="submit"
                  className="btn btn-primary  mt-3"
                  value=" Actualizar"
                />
              </div>
            </div>
          </form>
        </div>
      </div>
      <div className="card">
        <div className="card-header" id="headingThree">
          <h3 className="mb-0">
            <button
              className="btn btn-link collapsed"
              type="submit"
              data-toggle="collapse"
              data-target="#collapseThree"
              aria-expanded="false"
              aria-controls="collapseThree"
            >
              NUEVO PRECIO
            </button>
          </h3>
        </div>
      </div>
      <div
        id="collapseThree"
        className="collapse"
        aria-labelledby="headingThree"
        data-parent="#accordionExample"
      >
        <div className="card-body">
          <div className="form-group row">
            <div className="col-2">
              <label>Nombre</label>
            </div>
            <div className="col-10">
              <input
                name="NombrePrecio"
                onChange={props.handleNuevoNombrePrecio}
                value={props.NuevoNombrePrecio}
                className="form-control"
                required
              />
            </div>
          </div>
          <form onSubmit={props.handleSubmitNewPrecio}>
            <div className="form-group row mt-3">
              <div className="col-2">
                <label>Precio</label>
              </div>
              <div className="col-10">
                <input
                  name="Precio"
                  onChange={props.handleNuevoPrecio}
                  value={props.NuevoPrecio}
                  className="form-control"
                  required
                />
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
                />
              </div>
            </div>
            {props.mensajenewprecio ? (
              <div class="alert alert-success" role="alert">
                {props.mensajenewprecio}
              </div>
            ) : (
              <div></div>
            )}
            <div align="right">
              <button type="submit" className="btn btn-primary  mt-3">
                Guardar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default VerDetallesPresentacionUI;
