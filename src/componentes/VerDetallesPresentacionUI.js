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
  handleMedida,
  mensajedeactualizacion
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
                id="nombreVerPresentacion"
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
          </div>
          <div className="card mb-3">
            {mensajedeactualizacion ? (
             <div class="alert alert-success" role="alert">
                {mensajedeactualizacion}
              </div>
             ) : (<div></div>) }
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
            props.mensajedeactualizacion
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
              </tr>
            </thead>
            <tbody>{listPrecios(props.precios)}</tbody>
          </table>
        </div>
      </div>
      <div className="card">
        <div className="card-header" id="headingThree">
          <h2 className="mb-0">
            <button
              className="btn btn-link collapsed"
              type="button"
              data-toggle="collapse"
              data-target="#collapseThree"
              aria-expanded="false"
              aria-controls="collapseThree"
            >
              CREAR O ACTUALIZAR PRECIO
            </button>
          </h2>
        </div>
        <div
          id="collapseThree"
          className="collapse"
          aria-labelledby="headingThree"
          data-parent="#accordionExample"
        >
          <div className="card-body">
            Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus
            terry richardson ad squid. 3 wolf moon officia aute, non cupidatat
            skateboard dolor brunch. Food truck quinoa nesciunt laborum eiusmod.
            Brunch 3 wolf moon tempor, sunt aliqua put a bird on it squid
            single-origin coffee nulla assumenda shoreditch et. Nihil anim
            keffiyeh helvetica, craft beer labore wes anderson cred nesciunt
            sapiente ea proident. Ad vegan excepteur butcher vice lomo. Leggings
            occaecat craft beer farm-to-table, raw denim aesthetic synth
            nesciunt you probably haven't heard of them accusamus labore
            sustainable VHS.
          </div>
        </div>
      </div>
    </div>
  );
}

export default VerDetallesPresentacionUI;
