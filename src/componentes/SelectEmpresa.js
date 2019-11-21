import React, { useState, useEffect } from 'react';
import SelectSearch from "react-select-search";
import "../pages/styles/SelectSearch.css";

function SelectEmpresa({ Empresa, setEmpresa }) {

	const [empresas, setEmpresas] = useState(null);

	/********************************************
	 * Obtener empresas al montar el componente *
	 ********************************************/
	useEffect( () => {
		const getEmpresas = async () => {
			const respuesta = await fetch("/api/empresas");
			const {empresas} = await respuesta.json()
			const empresasList = empresas.map( empresa => {
                return {
                    atributos: empresa,
                    name: `${empresa.RazonSocial} - ${empresa.Ruc}`,
                    value: empresa.ID
                }
            })
			setEmpresas(empresasList)
		}
		getEmpresas();
    }, [])

    const handleSelectEmpresa = event => {
        const empresa = empresas.find(empresa => (empresa.value===event.value));
        setEmpresa(empresa.atributos);
    }

    if (empresas)
        return  <SelectSearch
                    value={Empresa && Empresa.ID}
                    onChange={handleSelectEmpresa}
                    options={empresas}
                    placeholder="Seleccionar Empresa"
                    autofocus={!Empresa}
                />

    return null;
}

export default SelectEmpresa;