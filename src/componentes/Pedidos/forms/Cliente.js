import React, { useEffect, useState } from "react";


const DNI_DOCUMENT_LENTH = 8;
const RUC_DOCUMENT_LENTH = 11;


export default function (props) {
  const [document, setDocument] = useState(null);
  const [client, setClient] = useState({
    name: '',
    address: '',
  })
  const [clientData, setClientData] = useState(null);
  const [canContinue, setCanContinue] = useState(false);

  useEffect(() => {
    props.onChangeClient(clientData)
  }, [clientData])

  useEffect(() => {
    if (!document) {
      return;
    }

    setClientData(null);

    const value = document.trim();

    const onlyNumbers = /^\d+$/;

    const isValid = onlyNumbers.test(value) && (value.length === DNI_DOCUMENT_LENTH || value.length === RUC_DOCUMENT_LENTH);

    if (!isValid) {
      return;
    }

    const fetchClient = async (doc) => {
      setClient({
        name: '',
        address: ''
      })

      const req = await fetch(`/api/preVentas/traerCliente/${doc}`);
      const data = await req.json();

      if (!Array.isArray(data)) {
        return;
      }

      const [clientData, ] = data;

      setClientData(clientData);
      
      setClient({
        name: clientData.RazonSocial,
        address: clientData.Direccion
      })
    }

    fetchClient(value);

  }, [document])

  useEffect(() => {
    if (client.name !== "" && client.address !== "") {
      setCanContinue(true);
    } else {
      setCanContinue(false);
    }
  }, [client])

  return (
    <>
      <div className="row">
        <div className="form-group col-12">
          <label className="font-weight-bold">
            Nro. Documento
          </label>
          <input type="text" className="form-control" placeholder="RUC/DNI" value={document} onChange={e => setDocument(e.target.value)} />
        </div>
        <div className="form-group col-12">
          <label className="font-weight-bold">
            Razón Social
          </label>
          <input type="text" value={client.name} className="form-control" disabled/>
        </div>
        <div className="form-group col-12">
          <label className="font-weight-bold">
            Dirección
          </label>
          <input type="text" value={client.address} className="form-control" disabled/>
        </div>
      </div>
      
      {canContinue && <button type="button" className="btn btn-outline-primary btn-verde-mfp btn-block" onClick={() => props.nextStep()}>Continuar</button>}

      <button type="button" className="btn btn-outline-secondary btn-lg btn-block" onClick={() => props.onCancel()}>Cancelar</button>
    </>
  );
}
