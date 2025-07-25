import React, { useState, useEffect } from "react";
import { notificarError } from "../Almacenes/AlmacenNotify";
import UbigeoSelector from "./UbigeoSelector";


function FindCompany({ subtitle }) {
    const [ruc, setRuc] = useState('');
    const [company, setCompany] = useState(null);

    const handleSearch = (ruc) => {
        const rucValido = /^20\d{9}$/.test(ruc);

        if (!rucValido) {
            notificarError('El formato del RUC ingresado es incorrecto.');
            return;
        }        

        fetchCompany(ruc);
    }

    const fetchCompany = async (ruc) => {
        const req = await fetch(`https://prorucdni.mifacturaperu.com/documentos/buscar/ruc/${ruc}`, {
            headers: {
                "Authorization": `Bearer 60e5b0d7bd24e8fa2dcefa1bf3550f6b020c0948`
            }
        });

        if (!req.ok) {
            notificarError('No se encontró la empresa con el RUC ingresado.');
            return;
        }

        const data = await req.json();
        setCompany(data);
    }

    return <>
        {
            subtitle && (
                <div className="col-12">
                    <h4 className="font-weight-bold h6 text-uppercase">{subtitle}</h4>
                </div>
            )
        }
        <div className="caja-fondo-blanco-m-2 p-4 container-fluid">
            <div className="row">            
                <div className="col-12 col-md-4 col-lg-3">
                    <div className="form-group">
                        <label htmlFor="companyName">RUC</label>
                        <div className="d-flex">
                            <div className="input__Almacen">
                                <input
                                    name="RUC"
                                    className="input__linea"
                                    type="text"
                                    placeholder="RUC"
                                    autoComplete="off"
                                    value={ruc}
                                    onChange={(e) => setRuc(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            handleSearch(ruc);
                                        }
                                    }}
                                />
                            </div>
                            <button className="btn btn-verde-mfp-letra-normal rounded-0" onClick={() => handleSearch(ruc)}>
                                Buscar
                            </button>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-md-8 col-lg-9">
                    <div className="form-group">
                        <label htmlFor="companyName">Razón Social</label>
                        <div className="input__Almacen">
                            <input name="RazonSocial" className="input__linea" type="text" disabled value={company?.name} />
                        </div>
                    </div>
                </div>
                <div className="col-12">
                    <div className="form-group">
                        <label htmlFor="companyName">Ubigeo</label>
                        <UbigeoSelector onChange={(ubigeo) => {
                            alert(ubigeo);
                        }} />
                    </div>
                </div>
                <div className="col-12">
                    <div className="form-group">
                        <label htmlFor="companyName">Dirección</label>
                        <div className="input__Almacen" disabled>
                            <input name="Direccion" className="input__linea" type="text" disabled value={company?.address} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
}

export default FindCompany;