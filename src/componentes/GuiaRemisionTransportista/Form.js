import React, { useState } from 'react';
import FindCompany from './FindCompany';


function Form() {

    const [showFindCompany, setShowFindCompany] = useState(true);
    const [selectedCompany, setSelectedCompany] = useState(null);

    const handleFindCompany = () => {
        setShowFindCompany(true);
    }

    const handleSaveCompany = (company) => {
        setSelectedCompany(company);
        setShowFindCompany(false);
    }

    const handleCloseFindCompany = () => {
        setShowFindCompany(false);
    }

    return <section className='ventas-fpay-section-vh' style={{height: '100vh'}}>
        <div className="container pt-5 pb-5">
            <div className="row">
                <div className="col-12 text-right">
                    <span>Guía de Remisión - Remitente 1234567890 - 1234567890</span>
                </div>
            </div>
            <div className="row mb-3">
                <div className="col-12">
                    <div className="caja-fondo-blanco-m-2 p-4">
                        <div className="row">
                            <div className='col-md-6'>
                                <div className='mb-3'>
                                    <p className="text-muted small mb-1">RUC</p>
                                    <h6 className="mb-0">1234567890</h6>
                                </div>
                            </div>
                            <div className='col-md-6'>
                                <div className='mb-3'>
                                    <p className="text-muted small mb-1">Razón Social</p>
                                    <h6 className="mb-0">Razón Social</h6>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md-6">
                                <div className="mb-3">
                                    <p className="text-muted small mb-1">Sucursal</p>
                                    <p className="mb-0">Sucursal - 1234567890</p>
                                </div>
                            </div>
                            
                            <div className="col-md-6">
                                <div className="mb-3">
                                    <p className="text-muted small mb-1">Dirección</p>
                                    <p className="mb-0">Dirección</p>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-md-6">
                                <div className="mb-3">
                                    <p className="text-muted small mb-1">Fecha de Emisión</p>
                                    <p className="mb-0">Fecha de Emisión</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-12">
                    <div className="caja-fondo-blanco-m-2">
                        <span className="ml-0 p-0">*Fecha de Inicio de Traslado</span>
                        <div className="input__Almacen">
                            <input name="FechaDeInicioDeTraslado" className="input__linea" type="date"/>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-12">
                    <div className="caja-fondo-blanco-m-2">
                        <span className="ml-0 p-0">Observaciones</span>
                        <div className="input__Almacen">
                            <input
                                name="ComentarioAdicional"
                                className="input__linea "
                                type="text"
                                value="Observaciones"
                            />
                        </div>
                    </div>
                </div>
            </div>
            <FindCompany show={showFindCompany} onHide={handleCloseFindCompany} onSave={handleSaveCompany} subtitle="*Información del remitente" />
            <FindCompany show={showFindCompany} onHide={handleCloseFindCompany} onSave={handleSaveCompany} subtitle="*Información del destinatario" />
        </div>
    </section>
}

export default Form;
