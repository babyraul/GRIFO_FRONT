import React, { useEffect, useState } from "react";
import Modal from "../clientes/ClienteModal";
import ClienteForm from "./forms/Cliente";
import ProductosForm from "./forms/Productos";

export function Registrar(props) {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [canContinue, setCanContinue] = useState(false);
  const [payload, setPayload] = useState({
    cliente: undefined,
    details: [],
  });
  const [client, setClient] = useState(null);

  const nextStep = () => {
    setStep(step + 1);
  }

  const previousStep = () => {
    setStep(step - 1);
  }

  const onChangeProp = (e) => {
    const { name, value } = e.target;
    setPayload({...payload, [name]: value});
  }

  return (
    <>
      <button
        type="button"
        className="ml-3 btn btn-outline-primary btn-verde-mfp mb-2"
        onClick={() => setIsOpen(true)}
      >
        Registrar
      </button>
      <Modal isOpen={isOpen} title="Registrar pedido" onClose={() => setIsOpen(false)}>
        <hr width="1080px" className="border-0" />
        <div className="container">
            <div className="progress my-3">
                <div
                className={`progress-bar ${step === 0 ? 'bg-success' : 'bg-info'}`}
                role="progressbar"
                style={{ width: `${(step / 3) * 100}%` }}
                aria-valuenow={(step/ 3) * 100}
                aria-valuemin="0"
                aria-valuemax="100"
                >
                Paso {step} de 3
                </div>
            </div>
            { step === 0 && <ClienteForm onChangeClient={(c) => setClient(c)} changeValidity={(can) => setCanContinue(can)}/> }
            { step === 1 && <ProductosForm client={client} changeValidity={(can) => setCanContinue(can)}/> }
        </div>
        { canContinue && <button className="btn btn-primary" onClick={() => nextStep()}>Continuar</button>}
      </Modal>
    </>
  );
}
