import React from "react";

class DetalleProductoCarrito extends React.Component {

  render() {
    return (
      <React.Fragment>
        <div id="tableDetProdPreventa" className="preventa__carrito">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>
                  Producto / Cantidad
                  / Precios / Total
                </th>
              </tr>
            </thead>
            <tbody>
              {this.props.detallePreventa.detalleItem.map(DetItem => {
                return (
                  (DetItem.IdTipoStock == 2) ? 
                  (
                    <tr key={
                        ""+DetItem.IdStock+DetItem.IdTipoStock+DetItem.IdProducto+
                        DetItem.IdPresentacion+DetItem.IdPrecioPlantilla+DetItem.IdPrecio+
                        DetItem.IdAlmacen}
                        bgcolor="#CEF6CE"
                        className="trDetallePreventa"
                    >
                      <td style={{ padding: 0 }}>
                        <div className="col-12">
                          <div style={{ fontSize: "14px" }} className="row form-group">
                            <div>{DetItem.NombreProducto}
                              {DetItem.NombrePresentacion==="PRINCIPAL"?"":` - ${DetItem.NombrePresentacion}`}
                            </div>
                            <div className="collapse ml-auto mr-4" id="collapseExample">
                              <button
                                type="button"
                                className="btn btn-outline-danger mr-2"
                                title="Disminuir en 1"
                                onClick={() =>
                                  this.props.RestarCantidadDet(DetItem)
                                }
                              >
                                <i className="fa fa-minus" title="Disminuir en 1"></i>
                              </button>
                              <button
                                type="button"
                                className="btn btn-outline-success mr-2"
                                title="Aumentar en 1"
                                onClick={() =>
                                  this.props.AgregarCantidadDet(DetItem)
                                }
                              >
                                <i className="fa fa-plus" title="Aumentar en 1"></i>
                              </button>
                              <button
                                type="button"
                                className="btn btn-outline-secondary"
                                title="Quitar item"
                                onClick={() =>
                                  this.props.RemoveProductoInList(DetItem)
                                }
                              >
                                <i className="fa fa-trash-alt" title="Quitar de Lista"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                        <div className="container">
                          <div className="row">
                            <div className="row form-group col-12">
                              <div>
                                <input
                                  type="number"
                                  style={{ backgroundColor: "rgb(53,96,90,0.18)" }}
                                  step="any"
                                  min="0"
                                  max="999999.999999"
                                  name="Cantidad"
                                  className="inputCantidadDet col-5"
                                  value={DetItem.Cantidad}
                                  onChange={e => this.props.InputCantidadDetalleChange(e, DetItem)}
                                  autoFocus
                                  onFocus={e => this.props.setActiveInput(e,DetItem, "Cantidad")} //cuando esta focus
                                />
                                <input
                                  type="number"
                                  style={{ backgroundColor: "#01a59c", color: "white" }}
                                  step="any"
                                  min="0"
                                  value={DetItem.PrecioVenta
                                    //.toLocaleString(undefined, { maximumFractionDigits: 2 })
                                  }
                                  onChange={e => this.props.InputPrecioVentaChange(e, DetItem)}
                                  name="PrecioVenta"
                                  className="inputPrecioVentaDet col-5"
                                  onFocus={e=> this.props.setActiveInput(e,DetItem, "PrecioVenta")}
                                  onBlur={()=>this.props.FindPrecioCosto(DetItem)}
                                />
                                <button
                                  className="btn btn-outline-info btn-sm ml-1"
                                  onClick={()=>this.props.handleOpenModalDescuento(DetItem)}
                                  title="Descuento"
                                >
                                  <i
                                  className="fa fa-arrow-down"
                                  title="Descuento"
                                  ></i>  
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: 0 }}>
                        <td style={{ padding: 0 }}>
                          {DetItem.Simbolo}
                        </td>
                        <td className="col-11" style={{ padding: 0 }}>
                          <div className="totalDetItem mr-1" style={{ textAlign: "end" }}>
                            {(DetItem.Total)
                            .toLocaleString('en-GB', { minimumFractionDigits:2, maximumFractionDigits: 2 })}
                          </div>
                        </td>
                        <div className="tdDivDetallePreventaPrecios">
                          <select
                            required
                            className="mt-1"
                            value={DetItem.Precio}
                            onChange={(e) => this.props.PrecioChange(e,DetItem)}
                          >
                            <option value={DetItem.PrecioMenor}>
                              Menor/Lista
                            </option>
                            <option value={DetItem.PrecioFamiliar}>
                              Familiar
                            </option>
                            <option value={DetItem.PrecioEspecial}>
                              Especial
                            </option>
                          </select>
                        </div>
                      </td>
                    </tr>
                  ):
                  (
                    <tr key={
                        ""+DetItem.IdStock+DetItem.IdTipoStock+DetItem.IdProducto+
                        DetItem.IdPresentacion+DetItem.IdPrecioPlantilla+DetItem.IdPrecio+
                        DetItem.IdAlmacen}
                        className="trDetallePreventa"
                    >
                        <td style={{ padding: 0 }}>
                          <div className="col-12">
                            <div style={{ fontSize: "14px" }} className="row form-group">
                              <div>
                                {DetItem.NombreProducto}
                                {DetItem.NombrePresentacion==="PRINCIPAL"?"":` - ${DetItem.NombrePresentacion}`}
                              </div>
                            </div>
                          </div>

                          <div className="container">
                            <div className="row">
                              <div className="row form-group col-12">
                                <div>
                                  <input
                                    type="number"
                                    style={{ backgroundColor: "rgb(53,96,90,0.18)"}}
                                    step="any"
                                    min="0"
                                    max="999999.999999"
                                    name="Cantidad"
                                    className="inputCantidadDet col-5"
                                    value={DetItem.Cantidad}
                                    onChange={e => this.props.InputCantidadDetalleChange(e, DetItem)}
                                    autoFocus
                                    //onClick={()=>this.setSelectionRange(0, this.value.length)}
                                    onFocus={e => this.props.setActiveInput(e,DetItem, "Cantidad")} //cuando esta focus
                                  />
                                  <input
                                    type="number"
                                    style={{ backgroundColor: "#01a59c", color: "white" }}
                                    step="any"
                                    min="0"
                                    value={DetItem.PrecioVenta
                                      //.toLocaleString(undefined, { maximumFractionDigits: 2 })
                                    }
                                    onChange={e => this.props.InputPrecioVentaChange(e, DetItem)}
                                    name="PrecioVenta"
                                    className="inputPrecioVentaDet col-5"
                                    onFocus={e=> this.props.setActiveInput(e,DetItem, "PrecioVenta")}
                                    onBlur={()=>this.props.FindPrecioCosto(DetItem)}
                                  />
                                  
                                </div>
                              </div>
                            </div>
                          </div>

                        </td>
                        <td style={{ padding: 0 }}>
                          <br/>
                          {DetItem.Simbolo}
                        </td>
                        <td style={{ padding: 0 }}>
                          <br/>
                          <label>
                            {(DetItem.Total)
                              .toLocaleString('en-GB', { minimumFractionDigits:2, maximumFractionDigits: 2 })}
                          </label>
                        </td>
                      <td>
                        {/* <td style={{ padding: 0 }}>
                          {DetItem.Simbolo}
                        </td>
                        <td className="col-11" style={{ padding: 0 }}>
                          <div className="totalDetItem mr-1" style={{ textAlign: "end" }}>
                            {(DetItem.Total)
                            .toLocaleString('en-GB', { minimumFractionDigits:2, maximumFractionDigits: 2 })}
                          </div>
                        </td> */}
                        <div className="tdDivDetallePreventaPrecios">
                          <select
                            required
                            className="mt-1"
                            value={DetItem.Precio}
                            onChange={(e) => this.props.PrecioChange(e,DetItem)}
                          >
                            <option value={DetItem.PrecioMenor}>
                              Menor/Lista
                            </option>
                            <option value={DetItem.PrecioFamiliar}>
                              Familiar
                            </option>
                            <option value={DetItem.PrecioEspecial}>
                              Especial
                            </option>
                          </select>
                        </div>
                        <div className="tdDivDetallePreventa ml-auto mr-4" /*style={{position:"absolute"}}*/>
                          <button
                            type="button"
                            className="btn btn-outline-danger mr-2"
                            title="Disminuir en 1"
                            onClick={() =>
                              this.props.RestarCantidadDet(DetItem)
                            }
                          >
                            <i className="fa fa-minus" title="Disminuir en 1"></i>
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline-success mr-2"
                            title="Aumentar en 1"
                            onClick={(e) =>
                              {e.stopPropagation()
                                this.props.AgregarCantidadDet(DetItem)}
                            }
                          >
                            <i className="fa fa-plus" title="Aumentar en 1"></i>
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline-secondary"
                            title="Quitar item"
                            onClick={() =>
                              this.props.RemoveProductoInList(DetItem)
                            }
                          >
                            <i className="fa fa-trash-alt" title="Quitar de Lista"></i>
                          </button>
                          <button
                            className="btn btn-outline-info ml-1"
                            onClick={()=>this.props.handleOpenModalDescuento(DetItem)}
                            title="Descuento"
                          >
                            <i
                            className="fa fa-arrow-down"
                            title="Descuento"
                            ></i>  
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                );
              })}
            </tbody>
          </table>
        </div>
      </React.Fragment>
    );
  }
}

export default DetalleProductoCarrito;
