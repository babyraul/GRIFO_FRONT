import React from "react";

class DetalleProductoCarrito extends React.Component {
  render() {
    return (
      <React.Fragment>
        <div id="tableDetProdPreventa">
          <table className="table table-hover">
            <tbody>
              {this.props.detallePreventa.detalleItem.map(DetItem => {
                return (
                  <tr key="{DetItem.IdStock}">
                    <td style={{ padding: 0 }}>
                      <div style={{ fontSize: "14px" }}>
                        {DetItem.NombreProducto}-{DetItem.NombrePresentacion}
                      </div>
                      <div
                        className="row form-group col-12" /*style={{height:"35px"}}*/
                      >
                        <div>
                          <input
                            type="number"
                            style={{
                              backgroundColor: "#BBBBBB",
                              textAlign: "end"
                            }}
                            step="any"
                            min="1"
                            max="999999.999999"
                            name="Cantidad"
                            className="inputCantidadDet col-5"
                            value={DetItem.Cantidad}
                            onChange={e =>
                              this.props.InputCantidadDetalleChange(e, DetItem)
                            }
                            onFocus={() => {
                              this.props.setActiveInput(DetItem, "Cantidad");
                            }} //cuando esta focus
                          />
                          <input
                            type="number"
                            style={{
                              backgroundColor: "#2E60FA",
                              color: "white"
                            }}
                            step="any"
                            min="0"
                            max="999999.999999"
                            value={DetItem.PrecioVenta}
                            onChange={e =>
                              this.props.InputPrecioVentaChange(e, DetItem)
                            }
                            name="PrecioVenta"
                            className="inputPrevioVentaDet col-7"
                            onFocus={() =>
                              this.props.setActiveInput(DetItem, "PrecioVenta")
                            }
                            onBlur={()=>this.props.FindPrecioCosto(DetItem)}
                          />
                        </div>
                        <div className="collapse mt-1" id="collapseExample">
                          <button
                            type="button"
                            className="btn btn-success mr-2"
                            title="Sumar"
                            onClick={() =>
                              this.props.AgregarCantidadDet(DetItem)
                            }
                          >
                            <i className="fa fa-plus" title="Sumar"></i>
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger mr-2"
                            title="Restar"
                            onClick={() =>
                              this.props.RestarCantidadDet(DetItem)
                            }
                          >
                            <i className="fa fa-minus" title="Restar"></i>
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary"
                            title="Remover"
                            onClick={() =>
                              this.props.RemoveProductoInList(DetItem)
                            }
                          >
                            <i className="fa fa-trash-alt" title="Remover"></i>
                          </button>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>{DetItem.Monto.toFixed(2)}</div>
                      <div>
                        <i
                          className="ml-1 fa fa-clipboard-list"
                          title="mostrar/ocultar Precios"
                          data-toggle="collapse"
                          data-target="#collapsePrecios"
                          aria-expanded="false"
                          aria-controls="collapsePrecios"
                        ></i>
                      </div>
                      <div className="collapse mt-1" id="collapsePrecios">
                        <select
                          required
                          className="btn btn-outline-dark dropdown-toggle col-8"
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
