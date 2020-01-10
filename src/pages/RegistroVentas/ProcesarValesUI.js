import React from "react";
import DetallePago from "./DetallePago";
import printA4 from "./A4";
import "./styles/Pagos.css";
import { FACTURA, BOLETA, VALE, RUC, DNI } from "../../Global";
import LinkButton from "../../componentes/LinkButton";
import EfectivoImg from "./images/efectivo.png";
import Mastercard from "./images/mastercard.png";
import Visa from "./images/visa.png";
import American from "./images/american.png";
import OtrosPagos from "./images/otros.png";
import Vales from "./Vales";
import BuscarClientePorDoc from "../../componentes/Preventas/BuscarClientePorDoc";
import "../../componentes/styles/tabla.css"

// function getDetallesPago(Pagos, updateMontoPago, updateReferenciaPago) {
//   return Pagos.map((pago, index) => {
//     return (
//       <DetallePago
//         IdTipoPago={pago.IdTipoPago}
//         Monto={pago.Monto}
//         Referencia={pago.Referencia}
//         handleMontoPago={async function(event) {
//           await updateMontoPago(index, event.target.value);
//         }}
//         handleReferenciaPago={function(event) {
//           updateReferenciaPago(index, event.target.value);
//         }}
//       />
//     );
//   });
// }
const ProcesarValesUI = props => {
  return (
    <>
      <div className="pagos__container">
        <div >
            {/* *************************
              ***BUSCAR CLIENTE POR DOC**
              ***************************/}
            <BuscarClientePorDoc
                DocChange={props.DocChange}
                Documento={props.Documento}
                setActiveInputDoc={props.setActiveInputDoc}
                TraerClientePorDoc={props.TraerClientePorDoc}
                dataCliente={props.dataCliente}
               // handleClickNuevo={this.handleClickNuevo}
                Alias={props.Alias}
                AliasChange={props.AliasChange}
            />
            
            {/* <Link
              to={"/preVentas/edit/" + original.original.IdPreventa}
              className="btn btn-outline-primary"
              title="Ir a la PreVenta"
            >
             <i className="fa fa-edit"></i>
            </Link> */}

        </div>
<div className="preventa__carrito">
              <div>
                <input type="text" id="buscarEmpresa" placeholder="Producto" value={props.buscar} onChange={props.handleChange} autoFocus/>
              </div>
              <label></label>
              <table className="table table-hover" style={{/*border:"2px solid #C2C2C2",*/borderTop:"0px"}}>
          <thead className="text-center bg-primary text-white col-12">
            <tr>
              <th>Producto/Presentación</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Tipo de Cambio</th>
              <th>Por Procesar</th>
              <th>Precio/Und.</th>
              <th>SubTotal</th>
            </tr>
          </thead>
          <tbody>
            {props.filtrarProductos.slice(0,10).map(productoVale=>{
              return(
                <tr>
                            <td>
                                {productoVale.NombreProducto} {productoVale.NombrePresentacion}
                            </td>
                            <td>
                                <label>{productoVale.Simbolo}</label>
                                <div>
                                  {productoVale.Precio
                                    .toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})
                                  }
                                </div>
                            </td>
                            <td>
                                <div>
                                {productoVale.Stock}
                                </div>
                            </td>
                            <td>
                                <div>
                                {productoVale.TipoCambio}
                                </div>
                            </td>
                            <td>
                                <div>
                                  <input type="number" 
                                  min="0" max={productoVale.Stock} 
                                  value={productoVale.porProcesar} 
                                  placeholder="Cant." 
                                  name={"porProcesar-".concat(productoVale.IdProducto,"-",productoVale.IdPresentacion,"-",productoVale.IdStock)} 
                                  onChange={e => props.porProcesarChange(e, productoVale)} 
                                  onBlur={e => props.ceroSiNoHayNumeroPorProcesar(e, productoVale)} /> {/* value={this.state.buscar} onChange={this.handleChange} */}
                                </div>
                            </td>
                            <td>
                                <div>
                                  <input type="number" 
                                  disabled={productoVale.añadirProcesar} //Analizar mejor como se activaría el precio cuando se cambia la cantidad de vales a procesar
                                              //Se puede hacer con una funcion igual que abajo
                                  min="0" 
                                  value={productoVale.precioUnidad} //Value 0 
                                  placeholder="Precio" 
                                  name={"precioUnidad-".concat(productoVale.IdProducto,"-",productoVale.IdPresentacion,"-",productoVale.IdStock)} 
                                  onChange={e => props.precioUnidadChange(e, productoVale)}
                                  onBlur={e => props.ceroSiNoHayNumeroPrecioUnidad(e, productoVale)} /> {/* value={this.state.buscar} onChange={this.handleChange} */}
                                </div>
                            </td>
                            <td>
                                <div>
                                <label>{productoVale.Simbolo}</label>
                                <label>{productoVale.SubTotal.toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})}</label>
                                </div>
                            </td>
                        </tr>
              )
            }

            )}
          </tbody>
        </table>
        
            </div>
        <div className="totals__container">
          {/* <div className="totals__container--item">
            <p value={props.TotalGravadas}>
              Gravado <strong>{props.TotalGravadas}</strong>
            </p>
            <p value={props.TotalInafectas}>
              Inafecto <strong>{props.TotalInafectas}</strong>
            </p>
            <p value={props.TotalExoneradas}>
              Exonerado <strong>{props.TotalExoneradas}</strong>
            </p>
          </div>
          <div className="totals__container--item">
            <p value={props.TotalICBPER}>
              ICBPER <strong>{props.TotalICBPER}</strong>
            </p>
            <p value={props.TotalIGV}>
              IGV <strong>{props.TotalIGV}</strong>
            </p>
            <p>
              Redondeo <strong>0.00</strong>
            </p>
          </div> */}
          <div className="totals__container--item-total">
            <p>Total S./</p>
            <input type="text" value={props.Total.toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})} readOnly></input>
          </div>

          <div className="totals__container--item">
            
            <button className="btn btn-outline-primary" type="submit" onClick={props.confirmarStock}>Confirmar Stock <i className="fas fa-sync"></i></button> {/* props.confirmarStockParaProcesar */}
        
        {/* <button
              type="submit"
              className="pagos__boton btn btn-dark"
              onClick={props.handlePagar}
            >
              Procesar
            </button>
            {props.Venta && (
              <>
                <button
                  className="btn btn-outline-info ml-1 ml-5"
                  onClick={props.handlePrintTicket}
                >
                  80 <i className="fas fa-print"></i>
                </button>
                <button
                  onClick={() => printA4(props.DetallesVenta, props.Venta)}
                  className="btn btn-outline-primary ml-1"
                >
                  A4 <i class="fas fa-print"></i>
                </button>
              </>
            )} */}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProcesarValesUI;
