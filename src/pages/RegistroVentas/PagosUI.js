import React from "react";
import DetallePago from "./DetallePago";

const css = `
    .pagos__container{
        display: flex;
        flex-flow: column;
        align-items: center;
    }
    .pagos {
        width: 500px;
        flex-basis: 25%;
    }
    .pagos__methods--container{
        display: flex;
        margin-top: 10px;
        justify-content: space-between;
    }

    .pagos__methods{
       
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
    
`;
const PagosUI = () => {
  return (
    <>
      <style>{css}</style>
      <div className="pagos__container">
        <div className="pagos">
          <div className="mt-3">Pagos</div>
          <div
            class="btn-group btn-group-toggle mb-3 mt-1"
            data-toggle="buttons"
          >
            <label class="btn btn-primary active">
              <input
                type="radio"
                name="options"
                id="option1"
                autocomplete="off"
                checked
              />{" "}
              Factura
            </label>
            <label class="btn btn-primary">
              <input
                type="radio"
                name="options"
                id="option2"
                autocomplete="off"
              />{" "}
              Boleta
            </label>
            <label class="btn btn-primary">
              <input
                type="radio"
                name="options"
                id="option3"
                autocomplete="off"
              />{" "}
              Vale
            </label>
          </div>
          <div>
            <DetallePago />
          </div>
          <div className="input__container">
              <label>Descuento</label>
              <input
                class="input"
                aria-label="Soles"
                placeholder="0.00"
              />
          </div>
          <div className="input__container">
              <label>Vuelto</label>
              <input
                class="input"
                aria-label="Soles"
                placeholder="0.00"
                readOnly
              />
          </div>
          <div className="pagos__methods--container">
            <div className="pagos__methods">
              <button type="button" class="btn btn-outline-success">
                Efectivo
              </button>
            </div>
            <div className="pagos__methods">
              <button type="button" class="btn btn-outline-danger">
                Mastercard
              </button>
            </div>
            <div className="pagos__methods">
              <button type="button" class="btn btn-outline-warning">
                Visa
              </button>
            </div>
            <div className="pagos__methods">
              <button type="button" class="btn btn-outline-primary">
                American Express
              </button>
            </div>
            <div className="pagos__methods">
              <button type="button" class="btn btn-outline-info">
                Otros
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PagosUI;
