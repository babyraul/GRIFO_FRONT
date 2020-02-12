import React from "react";
import {  BotonRemovePequeño, BotonDown, BotonAddPequeño, BotonMenosPequeño } from "../Plantillas/Botones";

class DetalleProductoCarrito extends React.Component {

  render() {
    return (
      <React.Fragment>
        <div id="tableDetProdPreventa" className="preventa__carrito">
          <table className="table table-hover">
            <thead>
              <tr>
                <th>Producto/ Cantidad/ Total</th>
                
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
                          <div >
                            <div style={{ fontSize: "14px" }} className="itemNombre">
                              <div>
                                {DetItem.NombreProducto}
                                {DetItem.NombrePresentacion==="PRINCIPAL"?"":` - ${DetItem.NombrePresentacion}`}
                              </div>
                              <div className="tdDivDetallePreventaPrecios">
                                  <select
                                    required
                                    className="mt-1 mr-1"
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
                                  Precio Costo:
                                  {DetItem.PrecioCosto
                                  .toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})}
                                </div>
                            </div>
                          </div>

                          <div className="tdDetallePreventa">
                              <div>
                                <input
                                  type="number"
                                  style={{ backgroundColor: "rgb(53,96,90,0.18)"}}
                                  step="any"
                                  min="0"
                                  max="999999.999999"
                                  name="Cantidad"
                                  className="inputCantidadDet"
                                  value={DetItem.Cantidad}
                                  onChange={e => this.props.InputCantidadDetalleChange(e, DetItem)}
                                  autoFocus
                                  onFocus={e => this.props.setActiveInput(e,DetItem, "Cantidad")} //cuando esta focus
                                />
                              </div>
                              
                              <div>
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
                                  className="inputPrecioVentaDet"
                                  onFocus={e=> this.props.setActiveInput(e,DetItem, "PrecioVenta")}
                                  onBlur={()=>this.props.FindPrecioCosto(DetItem)}
                                />
                              </div>
                              
                              <div>
                                {DetItem.Simbolo}
                                {(DetItem.Total)
                                .toLocaleString('en-GB', { minimumFractionDigits:2, maximumFractionDigits: 2 })}
                              </div>

                              <div>

                                <div className="tdDivDetallePreventa" /*style={{position:"absolute"}}*/>
                                  <BotonMenosPequeño
                                    type="button"
                                    title="Disminuir en 1"
                                    onClick={() =>
                                      this.props.RestarCantidadDet(DetItem)
                                    }
                                  />

                                  <BotonAddPequeño
                                    type="button"
                                    title="Aumentar en 1"
                                    onClick={(e) =>
                                      {e.stopPropagation()
                                        this.props.AgregarCantidadDet(DetItem)}
                                    }
                                  />

                                  <BotonRemovePequeño
                                    type="button"
                                    title="Quitar item"
                                    onClick={() =>
                                      this.props.RemoveProductoInList(DetItem)
                                    }
                                  />

                                  <BotonDown
                                    onClick={()=>this.props.handleOpenModalDescuento(DetItem)}
                                    title="Descuento"
                                  />

                                </div>
                              </div>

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
                          <div >
                            <div style={{ fontSize: "14px" }} className="itemNombre">
                              <div>
                                {DetItem.NombreProducto}
                                {DetItem.NombrePresentacion==="PRINCIPAL"?"":` - ${DetItem.NombrePresentacion}`}
                              </div>
                              <div className="tdDivDetallePreventaPrecios">
                                  <select
                                    required
                                    className="mt-1 mr-1"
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
                                  Precio Costo:
                                  {DetItem.PrecioCosto
                                  .toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})}
                                </div>
                            </div>
                          </div>

                          <div className="tdDetallePreventa">
                              <div>
                                <input
                                  type="number"
                                  style={{ backgroundColor: "rgb(53,96,90,0.18)"}}
                                  step="any"
                                  min="0"
                                  max="999999.999999"
                                  name="Cantidad"
                                  className="inputCantidadDet"
                                  value={DetItem.Cantidad}
                                  onChange={e => this.props.InputCantidadDetalleChange(e, DetItem)}
                                  autoFocus
                                  onFocus={e => this.props.setActiveInput(e,DetItem, "Cantidad")} //cuando esta focus
                                />
                              </div>
                              
                              <div>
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
                                  className="inputPrecioVentaDet"
                                  onFocus={e=> this.props.setActiveInput(e,DetItem, "PrecioVenta")}
                                  onBlur={()=>this.props.FindPrecioCosto(DetItem)}
                                />
                              </div>
                              
                              <div>
                                {DetItem.Simbolo}
                                {(DetItem.Total)
                                .toLocaleString('en-GB', { minimumFractionDigits:2, maximumFractionDigits: 2 })}
                              </div>

                              <div>

                                <div className="tdDivDetallePreventa" /*style={{position:"absolute"}}*/>
                                  <BotonMenosPequeño
                                    type="button"
                                    title="Disminuir en 1"
                                    onClick={() =>
                                      this.props.RestarCantidadDet(DetItem)
                                    }
                                  />

                                  <BotonAddPequeño
                                    type="button"
                                    title="Aumentar en 1"
                                    onClick={(e) =>
                                      {e.stopPropagation()
                                        this.props.AgregarCantidadDet(DetItem)}
                                    }
                                  />

                                  <BotonRemovePequeño
                                    type="button"
                                    title="Quitar item"
                                    onClick={() =>
                                      this.props.RemoveProductoInList(DetItem)
                                    }
                                  />

                                  <BotonDown
                                    onClick={()=>this.props.handleOpenModalDescuento(DetItem)}
                                    title="Descuento"
                                  />

                                </div>
                              </div>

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
