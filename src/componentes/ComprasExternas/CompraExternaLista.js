import React, { useState } from 'react';
import "react-table/react-table.css";
import "../Plantillas/Estilos.css"
import Modal from '../clientes/ClienteModal';
import { REGISTRAR_ACTION, EDITAR_ACTION, UNDEFINED_ACTION } from "./constants";
import CompraExternaForm from './CompraExternaForm';


export default function ComprasExternasLista(props) {
    const [action, setAction] = useState(UNDEFINED_ACTION);
    const [modalTitle, setModalTitle] = useState("");
    const [currentId, setCurrentId] = useState(undefined);
    
    const onCreate = () => {
        setCurrentId(undefined);
        setAction(REGISTRAR_ACTION);
        setModalTitle("Nueva compra externa");
    }

    const onEdit = (compraExternaId) => {
        setCurrentId(compraExternaId);
        setAction(EDITAR_ACTION);
        setModalTitle(`Editar compra externa: ${compraExternaId}`)
    }

    return <div className='ventas-fpay-section'>
        <div className="pt-3">
            <div className="justify-content-center contenedor-fecha-fpay caja-fondo-blanco-m-2 mt-3">
                <button
                    className="ml-3 btn btn-outline-primary btn-verde-mfp mb-2"
                    type="button"
                    onClick={() => onCreate()}>
                    Agregar movimiento
                </button>

                <button
                    className="ml-3 btn btn-outline-primary btn-verde-mfp mb-2"
                    type="button"
                    onClick={() => onEdit(1)}>
                    Editar movimiento
                </button>
            </div>
        </div>        
        {action !== UNDEFINED_ACTION && <Modal isOpen={true} title={modalTitle}> <CompraExternaForm currentId={currentId} onChangeCurrentId={(e) => setCurrentId(e)}/> </Modal>}
    </div>
}
