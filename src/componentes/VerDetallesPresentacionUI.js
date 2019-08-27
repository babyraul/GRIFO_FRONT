import React from "react";

function listLotes(IdLote, lotes, handleLote) {
  return (
    <select
      name="IdLote"
      onChange={handleLote}
      className="custom-select"
      required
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
            {unidad.Codigo.concat("-", unidad.Descripcion)}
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
  handleMedida
) {
  return (
    <>
      <div className="container">
        <label>Presentación</label>
        <div className="form-group">
          <input
            name="Nombre"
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
            required
            rows="3"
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
          />
        </div>

        <div className="card mb-3">
          <div className="card-body" align="right">
            <button type="submit" className="btn btn-primary">
              Guardar
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
function listPrecios(data, onClick) {
  return data.map(precio => {
    return (
      <tr key={precio.IdPrecio}>
        <td>{precio.Nombre}</td>
        <td>{precio.Precio}</td>
        {/* <td>
          <button
            type="button"
            className="btn btn-outline-primary  mr-1"
            // onClick={onClick(precio.IdPrecio)}
          >
            Detalles
          </button>
        </td> */}
      </tr>
    );
  });
}

function VerDetallesPresentacionUI(props) {
  return (
    <div className="container">
      <form onSubmit={props.actualizarPresentacion}>
        {getPresentacionData(
          props.presentacion,
          props.lotes,
          props.unidades,
          props.handleNombre,
          props.handleDescripcion,
          props.handleLote,
          props.handleUnidad,
          props.handleMedida
        )}
      </form>
      <table className="table table-hover">
        <thead>
          <tr>
            <th scope="col">Nombre</th>
            <th scope="col">Precio</th>
          </tr>
        </thead>
        <tbody>{listPrecios(props.precios)}</tbody>
      </table>
    </div>
  );
}

export default VerDetallesPresentacionUI;
