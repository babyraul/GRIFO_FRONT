import React from "react";

class DetalleProductoCarrito extends React.Component {
  render() {
    return (
      <React.Fragment>
        <div id="tableDetProdPreventa">
          <table className="table table-hover" style={{border:"2px solid #C2C2C2"}}>
            <thead>
              <tr>
                <th>
                  Producto/Cantidad
                    <button title="mostrar/ocultar opciones"
                      className="btn btn-primary btn-sm mr-1 ml-1"
                      data-toggle="collapse"
                      data-target="#collapseExample"
                      aria-expanded="false"
                      aria-controls="collapseExample">
                      <i
                        className="fa fa-edit"
                        title="mostrar/ocultar opciones"
                      ></i>  
                    </button>
                  /Precio
                    <button title="mostrar/ocultar Precios"
                      className="btn btn-warning btn-sm ml-1"
                      data-toggle="collapse"
                      data-target="#collapsePrecios"
                      aria-expanded="false"
                      aria-controls="collapsePrecios">
                      <i
                        className="fa fa-coins"
                        title="mostrar/ocultar Precios"
                      ></i>
                    </button>
                </th>
                <th>
                  Total
                </th>
              </tr>
            </thead>
            <tbody>
              {this.props.detallePreventa.detalleItem.map(DetItem => {
                return (
                  <tr key="{DetItem.IdStock}">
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
                                style={{ backgroundColor: "#BBBBBB" }}
                                step="any"
                                min="1"
                                max="999999.999999"
                                name="Cantidad"
                                className="inputCantidadDet col-5"
                                value={DetItem.Cantidad}
                                onChange={e => this.props.InputCantidadDetalleChange(e, DetItem)}
                                autoFocus
                                onFocus={() => this.props.setActiveInput(DetItem, "Cantidad")} //cuando esta focus
                              />
                              <input
                                type="number"
                                style={{ backgroundColor: "#2E60FA", color: "white" }}
                                step="any"
                                min="0"
                                max="999999.999999"
                                value={DetItem.PrecioVenta
                                  /*.toLocaleString('en-GB', { minimumFractionDigits:2, maximumFractionDigits: 2 })*/
                                }
                                onChange={e => this.props.InputPrecioVentaChange(e, DetItem)}
                                name="PrecioVenta"
                                className="inputPrecioVentaDet col-7"
                                onFocus={()=> this.props.setActiveInput(DetItem, "PrecioVenta")}
                                onBlur={()=>this.props.FindPrecioCosto(DetItem)}
                              />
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
                          {DetItem.Monto.toLocaleString('en-GB', { minimumFractionDigits:2, maximumFractionDigits: 2 })}
                        </div>
                      </td>
                      <div className="collapse" id="collapsePrecios">
                        <select
                          required
                          className="btn btn-outline-dark dropdown-toggle mt-1"
                          aria-haspopup="true"
                          name="clase"
                          value={DetItem.Precio}
                          onChange={(e) => this.props.PrecioChange(e,DetItem)}
                        >
                          <option value={DetItem.PrecioMenor}>
                            Precio Menor/Lista
                          </option>
                          <option value={DetItem.PrecioFamiliar}>
                            Precio Familiar
                          </option>
                          <option value={DetItem.PrecioEspecial}>
                            Precio Especial
                          </option>
                        </select>
                      </div>
                    </td>
                  </tr>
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
