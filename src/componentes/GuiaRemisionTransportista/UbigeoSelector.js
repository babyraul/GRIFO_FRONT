import React, { useState, useEffect } from "react";
import { notificarError } from "../Almacenes/AlmacenNotify";

const DEFAULT_CODE = "";

function UbigeoSelector({ onChange }) {
    const [ubigeos, setUbigeos] = useState([]);

    const [region, setRegion] = useState(DEFAULT_CODE);
    const [provincia, setProvincia] = useState(DEFAULT_CODE);
    const [distrito, setDistrito] = useState(DEFAULT_CODE);

    const [regiones, setRegiones] = useState([]);
    const [provincias, setProvincias] = useState([]);
    const [distritos, setDistritos] = useState([]);

    useEffect(() => {
        fetchUbigeos();
    }, []);

    useEffect(() => {
        updateRegiones();
    }, [ubigeos]);

    useEffect(() => {
        setProvincias([]);
        setProvincia(DEFAULT_CODE);
        setDistrito(DEFAULT_CODE);
        setDistritos([]);

        if (region !== DEFAULT_CODE) {
            updateProvincias();
        }
    }, [region]);

    useEffect(() => {
        setDistrito(DEFAULT_CODE);
        setDistritos([]);

        if (provincia !== DEFAULT_CODE) {
            updateDistritos();
        }
    }, [provincia]);

    useEffect(() => {
        if (distrito !== DEFAULT_CODE) {
            const ubigeoCode = region + provincia + distrito;
            onChange && onChange(ubigeoCode);
        }
    }, [distrito, region, provincia, onChange]);

    const updateRegiones = () => {
        const regiones = ubigeos.filter(ubigeo => 
            ubigeo.CodRegion !== '00' && 
            ubigeo.CodProvincia === '00' && 
            ubigeo.CodDistrito === '00'
        );
        setRegiones(regiones);
    }

    const updateProvincias = () => {
        const provincias = ubigeos.filter(ubigeo => 
            ubigeo.CodRegion === region && 
            ubigeo.CodProvincia !== '00' && 
            ubigeo.CodDistrito === '00'
        );
        setProvincias(provincias);
    }

    const updateDistritos = () => {
        const distritos = ubigeos.filter(ubigeo => 
            ubigeo.CodRegion === region && 
            ubigeo.CodProvincia === provincia && 
            ubigeo.CodDistrito !== '00'
        );
        setDistritos(distritos);
    }

    const fetchUbigeos = async () => {
        try {
            const req = await fetch(`/api/clientes/ubigeos`);

            if (!req.ok) {
                notificarError('No se pudieron obtener los ubigeos.');
                return;
            }

            const data = await req.json();
            setUbigeos(data.results);
        } catch (error) {
            notificarError('Error al cargar los ubigeos.');
        }
    }

    return (
        <div className="d-flex">
            <select 
                id="region" 
                className="input__linea" 
                value={region}
                onChange={(e) => setRegion(e.target.value)}
            >
                <option value={DEFAULT_CODE} disabled>Seleccione región</option>
                {
                    regiones.map(regionItem => (
                        <option key={regionItem.CodRegion} value={regionItem.CodRegion}>
                            {regionItem.NombreUbigeo}
                        </option>
                    ))
                }
            </select>
            <select 
                id="provincia" 
                className="input__linea" 
                value={provincia}
                onChange={(e) => setProvincia(e.target.value)}
                disabled={region === DEFAULT_CODE}
            >
                <option value={DEFAULT_CODE} disabled>Seleccione provincia</option>
                {
                    provincias.map(provinciaItem => (
                        <option key={provinciaItem.CodProvincia} value={provinciaItem.CodProvincia}>
                            {provinciaItem.NombreUbigeo}
                        </option>
                    ))
                }
            </select>
            <select 
                id="distrito" 
                className="input__linea" 
                value={distrito}
                onChange={(e) => setDistrito(e.target.value)}
                disabled={provincia === DEFAULT_CODE}
            >
                <option value={DEFAULT_CODE} disabled>Seleccione distrito</option>
                {
                    distritos.map(distritoItem => (
                        <option key={distritoItem.CodDistrito} value={distritoItem.CodDistrito}>
                            {distritoItem.NombreUbigeo}
                        </option>
                    ))
                }
            </select>
        </div>
    );
}

export default UbigeoSelector;