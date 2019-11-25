import React, {useState, useEffect} from 'react';

const useEmpresas = () => {
    const [empresas, setEmpresas] = useState(null);

    useEffect( () => {
        const getEmpresas = async () => {
            const respuesta = await fetch("/api/empresas");
            const {empresas} = await respuesta.json()
            setEmpresas(empresas)
        }
        getEmpresas();
    }, [])

    return empresas;
}

    export default useEmpresas;