import React from "react";
import DetallePago from "./DetallePago";
import "./styles/Pagos.css";


function listProductosCarrito(data) {
  return data.map(item => {
    return (
      <>
        {/* <tr >
          <td>{item.Cantidad}</td> 
          <td>{item.NombreProducto}</td>
           <td>{item.NombrePresentacion}</td> *
          <td>{item.PrecioVenta}</td>
        </tr> */}

        <div className="items__carrito">

          <card className="titulo__item__carrito">
              <p>Cantidad</p>
              <p>Producto</p>
              <p>Precio</p>
            </card> 
            <card key={item.IdDetallePreventa} className="item__carrito">
              <p>{item.Cantidad}</p>
              <p>{item.NombreProducto}</p>
              <p>{item.PrecioVenta}</p>
            </card>            
          </div>


      </>
    );
  });
}

const PagosUI = (props) => {
  return (
    <>
      <div className="pagos__container">     
        <div className="pagos">
          <div className="preventa__container">
            <div className="preventa__cliente">
              <h6>{props.preventa.Alias}</h6>
              <p>{props.preventa.NroTipoDocumento + " "}{props.preventa.RazonSocial}</p>
            </div>
            <div className="preventa__carrito">
              
               <div id="carrito" className="table">
                {/* <thead>
                  <tr>
                    <th scope="col">Cantidad</th>
                    <th scope="col">Producto</th>
                     <th scope="col">Presentacion</th> 
                    <th scope="col">PrecioVenta</th>
                  </tr>
                </thead> */}
                {/* <tbody> */}
                  {listProductosCarrito(props.detallePreventa)}
                {/* </tbody> */}
              </div> 
            </div>
          </div>
          <div className="calculadora">
            Calculadora
          </div>
          <div className="encabezado">
          <div className="mt-3">Pagos</div>
          <div className="pagos__tipo--comprobante">
            <button type="button" className="pagos__tipo--comprobante--item">
              Factura
            </button>
            <button
              type="button"
              className="pagos__tipo--comprobante--item--active"
            >
              Boleta
            </button>
            <button type="button" className="pagos__tipo--comprobante--item">
              Vale
            </button>
          </div>
          <div className="detalles__pago">
            <div className="detalles__pago__item">
              <DetallePago />
            </div>
          </div>
          </div>
        </div>

        <div className="info__input__container">
          <div className="input__container">
            <label>Descuento</label>
            <input className="input" aria-label="Soles" placeholder="0.00" />
          </div>
          <div className="input__container">
            <label>Vuelto</label>
            <input
              className="input"
              aria-label="Soles"
              placeholder="0.00"
              readOnly
            />
          </div>
        </div>
        <div className="pagos__methods--container">
          <div className="pagos__methods">
            <button type="button" className="btn btn-outline-success">
              Efectivo
            </button>
          </div>
          <div className="pagos__methods">
            <button type="button" className="btn btn-outline-danger">
              Mastercard
            </button>
          </div>
          <div className="pagos__methods">
            <button type="button" className="btn btn-outline-primary">
              Visa
            </button>
          </div>
          <div className="pagos__methods">
            <button type="button" className="btn btn-outline-success">
              American Express
            </button>
          </div>
          <div className="pagos__methods">
            <button type="button" className="btn btn-outline-info">
              Otros
            </button>
          </div>
          <div className="pagos__methods">
            <button type="button" className="btn btn-outline-warning">
              Crédito
            </button>
          </div>
        </div>
        <div className="totals__container">
          <div className="totals__container--item">
            <p>
              Exonerado <strong>0.00</strong>
            </p>
            <p>
              Inafecto <strong>0.00</strong>
            </p>
            <p>
              ICBPER <strong>0.00</strong>
            </p>
          </div>
          <div className="totals__container--item">
            <p>
              Subtotal <strong>0.00</strong>
            </p>
            <p>
              IGV <strong>0.00</strong>
            </p>
            <p>
              Redondeo <strong>0.00</strong>
            </p>
          </div>
          <div className="totals__container--item-total">
            <p>Total S./</p>
            <h1>2,000.00</h1>
          </div>
          <div className="totals__container--item">
            <button className="pagos__boton btn btn-primary">Pagar</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default PagosUI;
