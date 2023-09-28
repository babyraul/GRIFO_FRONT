import React, { useState, useEffect } from "react";
import ProveedorForm from "./ProveedorForm";


export default function CompraExternaCrear() {
  const TABS = ["datos-proveedor", "lista-items"];

  const [payload, setPayload] = useState({
    fechaMovimiento: new Date(),
    tipoMovimiento: "",
    documentoAsociado: "",
    documentoSerie: "",
    documentoNumero: "",
    tipoCambio: 0,
    glosa: ""
  });
  const [isRegistered, setIsRegistered] = useState(false);
  const [currentTab, setCurrentTab] = useState("datos-proveedor");

  const onClickTab = (target) => {
    TABS.forEach(t => {
      const tab = document.getElementById(`${target}-tab`);
      const pane = document.getElementById(target);

      tab.classList.remove('active')
      pane.classList.remove('active')

      if (t === target) {
        tab.classList.add('active')
        pane.classList.add('active')
        pane.classList.add('show')
      }
    })
  }

  const onCancel = () => {
    
  }

  const onRegister = () => {

  }

  return (
    <>
      <hr width="1080px" />
      <ul className="nav nav-tabs" id="pills-tab" role="tablist">
        <li className="nav-item">
          <a
            className="nav-link"
            id="datos-proveedor-tab"
            data-toggle="tab"
            href="#datos-proveedor"
            role="tab"
            aria-controls="datos-proveedor"
            onClick={() => onClickTab('datos-proveedor')}
          >
            Datos compra externa
          </a>
        </li>
        <li className="nav-item">
          <a
            className="nav-link"
            id="lista-items-tab"
            data-toggle="tab"
            href="#lista-items"
            role="tab"
            aria-controls="lista-items"
            onClick={() => onClickTab('lista-items')}
          >
            Lista de items
          </a>
        </li>
      </ul>

      <div className="tab-content container" id="pills-tabContent">
        <div className="tab-pane fade" id="datos-proveedor" role="tabpanel" aria-labelledby="datos-proveedor-tab">
          <div className="row">
            <div className="col-12">
              <ProveedorForm />
            </div>
            <div className="form-group col-12">
              <label className="font-weight-bold" htmlFor="fechaMovimiento">Fecha Movimiento</label>
              <input type="date" value={payload.fechaMovimiento}
                    className="form-control"
                    onChange={(e) => setPayload({...payload, fechaMovimiento: e.target.value})}/>
            </div>
            <div className="form-group col-12">
              <label className="font-weight-bold" htmlFor="tipoMovimiento">Tipo de movimiento</label>
              <select className="form-control" id="tipoMovimient">
                <option>-- SELECCIONAR --</option>
              </select>
            </div>
            <div className="form-group col-12">
              <label className="font-weight-bold" htmlFor="documentoAsociado">Documento asociado</label>
              <select className="form-control" id="documentoAsociado">
                <option>-- SELECCIONAR --</option>
              </select>
            </div>
            <div className="form-group col-12">
              <label className="font-weight-bold" htmlFor="documentoSerie">Serie</label>
              <input type="text" value={payload.documentoSerie}
                    className="form-control"
                    onChange={(e) => setPayload({...payload, documentoSerie: e.target.value})}/>
            </div>
            <div className="form-group col-12">
              <label className="font-weight-bold" htmlFor="documentoNumero">Nro Documento</label>
              <input type="text" value={payload.documentoNumero}
                    className="form-control"
                    onChange={(e) => setPayload({...payload, documentoNumero: e.target.value})}/>
            </div>
            <div className="form-group col-12">
              <label className="font-weight-bold" htmlFor="glosa">Glosa</label>
              <textarea className="form-control" ccols="3" value={payload.glosa} onChange={(e) => setPayload({...payload, glosa: e.target.value})}></textarea>
            </div>

            <div className="col-12 d-flex justify-content-center">
              <button type="button" className="btn btn-secondary mx-2" onClick={() => onCancel()}>Cancelar</button>
              <button type="button" className="btn btn-info mx-2" onClick={() => onRegister()}>Registrar compra</button>
            </div>
          </div>
        </div>
        <div className="tab-pane fade show" id="lista-items" role="tabpanel" aria-labelledby="lista-items-tab">
          <div className="row">
            <h1>Lista items</h1>
          </div>
        </div>
      </div>

    </>
  );
}
