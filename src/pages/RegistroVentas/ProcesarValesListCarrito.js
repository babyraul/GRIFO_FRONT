import React from "react";

class ProcesarValesListCarrito extends React.Component {
  render() {
    // console.log(this.props)
    return (
      <React.Fragment>
        <div id="tableDetProdPreventa">
          <table className="table table-hover" /*style={{border:"2px solid #C2C2C2"}}*/>
            <thead>
              <tr>
                <th>
                  Producto/Cantidad
                    <button title="mostrar/ocultar opciones"
                      className="btn btn-outline-primary btn-sm mr-1 ml-1"
                      data-toggle="collapse"
                      data-target="#collapseExample"
                      aria-expanded="false"
                      aria-controls="collapseExample">
                      <i
                        className="fa fa-edit"
                        title="mostrar/ocultar opciones"
                      ></i>  
                    </button>
                  /Precios
                    
                </th>
                <th>
                  Total
                </th>
              </tr>
            </thead>
            <tbody>
              {this.props.dataProductosMostrar.productosVale.map(DetItem => {
                return (
                  <tr key={
                      ""+DetItem.IdStock+DetItem.IdTipoStock+DetItem.IdProducto+
                      DetItem.IdPresentacion+DetItem.IdPrecioPlantilla+DetItem.IdPrecio+
                      DetItem.IdAlmacen
                      // ""
                      }>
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
                                min="0"
                                max="999999.999999"
                                name="Cantidad"
                                className="inputCantidadDet col-5"
                                value={DetItem.Cantidad}
                                 onChange={e => this.props.InputCantidadDetalleChange(e, DetItem)}
                                autoFocus
                                // onFocus={() => this.props.setActiveInput(DetItem, "Cantidad")} //cuando esta focus
                              />
                              <input
                                type="number"
                                style={{ backgroundColor: "#2E60FA", color: "white" }}
                                step="any"
                                min="0"
                                name="PrecioVenta"
                                className="inputPrecioVentaDet col-5"
                                value={DetItem.PrecioVenta
                                }
                                onChange={e => this.props.InputPrecioVentaChange(e, DetItem)}
                               
                                // onFocus={()=> this.props.setActiveInput(DetItem, "PrecioVenta")}
                                // onBlur={()=>this.props.FindPrecioCosto(DetItem)}
                              />
                              <button
                                className="btn btn-outline-info btn-sm ml-1"
                                onClick={()=>this.props.handleOpenModalDescuento(DetItem)}
                                title="Descuento y Gratuito"
                              >
                                <i
                                className="fa fa-arrow-down"
                                title="Descuento y Gratuito"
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
                          {(DetItem.Total).toLocaleString('en-GB', { minimumFractionDigits:2, maximumFractionDigits: 2 })}
                        </div>
                      </td>
                      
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

export default ProcesarValesListCarrito;