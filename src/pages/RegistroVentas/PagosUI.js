import React from "react";
import DetallePago from "./DetallePago";

const css = `
    .pagos__container{
        display: flex;
        flex-flow: column;
        align-items: center;
    }
    .pagos {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 80%;
    }
    .encabezado{
      display: flex;
      flex-flow: column;      
      justify-content: center; 
      flex-basis: 40%;
    }
    .pagos__tipo--comprobante{
        display: flex;
        margin-bottom: 10px;
    }
    .pagos__tipo--comprobante--item{
        background-color: #D7D6D6;
        flex-grow: 1;
        text-align: center;
        border: none;
        height: 45px;
        margin-top: 5px;
    }

    .pagos__tipo--comprobante--item:hover{
        background-color: #007bff;
        flex-grow: 3;
        transition: flex .5s;
        color: white;
        cursor: pointer;
    }

    .pagos__tipo--comprobante--item--active{
        background-color: #007bff;
        color: white;
        flex-grow: 3;
        color: white;
        transition: flex .5s;
        cursor: pointer;
        text-align: center;
        border: none;
        height: 45px;
        margin-top: 5px;
    }

    .pagos__methods--container{
        display: flex;
        margin-top: 10px;
        justify-content: space-between;
        width: 45%;
        position:absolute;
        bottom:20%;

    }
    .totals__container{
        display: flex;
        margin-top: 10px;
        background-color:#D7D6D6;
        justify-content: space-between;
        align-items: center;
        width:80%;
        padding: 1%;
        position:absolute;
        bottom:0;
    }
    .totals__container--item{
        flex-grow:1;
        margin-left: 2px;
        
    }
    .totals__container--item-total{
      flex-grow:2;
      display:flex;
      justify-content: space-between;
      align-items: center;
    }
    .totals__container--item-total p{
      margin-right: 5px;
    }
    .totals__container--item-total h1{
      margin-right: 5px;
      flex-basis: 75%;
      font-weight: bold;
    }
    .info__input__container{
        display: flex;
        flex-flow: column;
        width: 35%;
        bottom:25%;
        position:absolute;
    }
    .input__container{
        display: flex;
        margin-top: 5px;
        justify-content: space-between;
        align-items: center;
    }
    .input__container label{
        margin-left: 7%;
        font-size: 16px;
    }
    .input{
        flex-basis: 70%;
        background-color: transparent; 
        border-top: 0px;
        border-left: 0px;
        border-right: 0px; 
        border-bottom: 2px solid #A4A1A1;
        font-size: 16px;
        margin-bottom: 20px;
        padding: 0px 20px;
        outline: none;
        height: 50px;
        border-radius: 0;
        font-weight: bold;
        color: #464646;
        text-align:right;
    }
    .input:focus{
         border-bottom: 2px solid #464646;
        
    }
    .detalles__pago{
      margin-top: 10px;
      height: 350px;
      display: flex;
      flex-flow: column;
      justify-content: space-between;
      overflow: auto;
    }

    .detalles__pago__item{
      flex-grow: 1;
      margin-bottom: 5px;
    }
    .pagos__boton{
      width: 180px;
      height: 90px;
      border-radius: 26px;
      -webkit-backdrop-filter: blur(3px);
      backdrop-filter: blur(3px);
      box-shadow: 3px 3px 4px 0 rgba(0, 0, 0, 0.16);      
      background-color: #0e66bb;
    }
    .preventa__container{
      flex-basis: 30%;
      display:flex;
      flex-flow: column;
      justify-content: space-between;
      width: 100%;
      height: 100%;
      margin-right: 10px;
    }
    .preventa__cliente{
      margin-bottom: 10px;
    }

    .preventa__carrito{
      flex-basis: 75%;
    }
    .calculadora{
    }
    
`;
const PagosUI = () => {
  return (
    <>
      <style>{css}</style>
      <div className="pagos__container">     
        <div className="pagos">
          <div className="preventa__container">
            <div className="preventa__cliente">cliente</div>
            <div className="preventa__carrito">carrito</div>
          </div>
          <div className="calculadora">
            calculadora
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
            <div className="detalles__pago__item">
              <DetallePago />
            </div>
            <div className="detalles__pago__item">
              <DetallePago />
            </div>
            <div className="detalles__pago__item">
              <DetallePago />
            </div>
            <div className="detalles__pago__item">
              <DetallePago />
            </div>
            <div className="detalles__pago__item">
              <DetallePago />
            </div>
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
