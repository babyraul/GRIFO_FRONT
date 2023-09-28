import React, { useState, useEffect } from 'react';
import "react-table/react-table.css";
import "../Plantillas/Estilos.css"
import Modal from '../clientes/ClienteModal';
import CompraExternaEditar from './CompraExternaEditar';
import { REGISTRAR_ACTION, EDITAR_ACTION, UNDEFINED_ACTION } from "./constants";
import CompraExternaCrear from './CompraExternaCrear';
import PageLoading from '../PageLoading.js';


export default function ComprasExternasLista(props) {
    const [action, setAction] = useState(UNDEFINED_ACTION);
    
    const onCreate = () => {
        setAction(REGISTRAR_ACTION);
    }

    return <div className='ventas-fpay-section'>
        <div className="pt-3">
            <div className="justify-content-center contenedor-fecha-fpay caja-fondo-blanco-m-2 mt-3">
                <button
                    className="ml-3 btn btn-outline-primary btn-verde-mfp mb-2"
                    type="button"
                    onClick={onCreate}>
                    Agregar movimiento
                </button>
            </div>
        </div>        
        { action == REGISTRAR_ACTION && <Modal isOpen={true} title="Nueva compra externa"> <CompraExternaCrear/> </Modal>  }
        { action == EDITAR_ACTION && <Modal isOpen={true}> <CompraExternaEditar /> </Modal> }
    </div>
}
