import React, { useState, useEffect } from 'react';
import PagoSelector from '../componentes/PuntoVenta/PagoSelector';
import PagoDetalle from '../componentes/PuntoVenta/PagoDetalle';
import AccionesVenta from '../componentes/PuntoVenta/AccionesVenta';
import IslandSelector from '../componentes/PuntoVenta/IslandSelector';
import ClientPicker from '../componentes/invoice/ClientPicker';
import InvoiceInfoInput from '../componentes/invoice/InvoiceInfoInput';
import DetallesProductoPreventa from '../componentes/Preventas/DetallesProductoPreventa';
import { BOLETA } from '../Global';
import DocTypeSelector from '../componentes/invoice/DocTypeSelector';

const Grifos = () => {
    const [isMobile, setIsMobile] = useState(false);
    const [payload, setPayload] = useState({});

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);

        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    if (isMobile) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
                <div className="alert alert-warning" role="alert">
                    <h4 className="alert-heading">Dispositivo no compatible</h4>
                    <p>Este modulo solo puede ser utilizado desde una computadora de escritorio.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="container-fluid">
            <div className="row mt-2">
                <div className="col-md-7 px-1">
                    <div className="card rounded-3 border-1 border-dark bg-transparent mb-2">
                        <div className="card-body pb-2">
                            <IslandSelector onSelectItem={(e) => console.log(e)} />
                            <div className="preventa__cliente mt-1 mb-1" style={{ display: "block" }}>
                                <div className="row contenedor-muestra-clientes">
                                    <div className="col-12 col-md-8 mb-1" style={{ zIndex: "99" }}>
                                        <ClientPicker defaultClient={"99999999"} onSelectClient={c => console.log(c)} />
                                    </div>
                                    <div className="preventa__cliente2 botones-desk muestra-clientes">
                                        {payload._client ? `${payload._client.RazonSocial}` : "CLIENTE NO REGISTRADO"}
                                    </div>
                                    <div className="preventa__cliente2 botones-resp">
                                        {payload._client ? `${payload._client.RazonSocial}` : "CLIENTE NO REGISTRADO"}
                                    </div>
                                    <div className="col-12 col-md-3" style={{ zIndex: "99" }}>
                                        <InvoiceInfoInput defaultText={""} onChangeInfo={e => console.log(e)} placeholder={"Placa (opcional)"} />
                                    </div>
                                </div>
                            </div>
                            <DocTypeSelector
                                hideDocKeys={false}
                                value={payload.IdTipoDocumentoSunat ? payload.IdTipoDocumentoSunat : BOLETA}
                                onChange={d => console.log(d)}/>
                            <DetallesProductoPreventa
                                defaultBgInProductDetail={false}
                                load={false}
                                detalles={[]}
                                onSecretKeyPress={() => {}}
                                venderConListaPrecios={1}
                                incrementarPrecioProd={true}
                                PrecioChange={() => {}}
                                InputCantidadDetalleChange={() => {}}
                                InputPrecioVentaChange={() => {}}
                                RestarCantidadDet={() => {}}
                                AgregarCantidadDet={() => {}}
                                RemoveProductoInList={() => {}}
                                handleOpenModalDescuento={() => {}}
                                onBlurInputCantidad={() => {}}
                                descuentoPorCliente={0}
                                onBlurPrecioVenta={() => {}}
                                canUpdatePrice={true}
                                canUpdateTotal={true}
                                onChangeTotal={() => {}}
                                onBlurTotal={() => {}}
                            />
                        </div>
                    </div>
                </div>
                <div className="col-md-5 px-1">
                    <div className="card rounded-3 border-1 border-dark bg-transparent mb-2">
                        <div className="card-body pb-2">
                            <PagoSelector />
                            <PagoDetalle />
                            <AccionesVenta />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Grifos;
