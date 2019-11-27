import React, {useState, useEffect} from 'react';

/**
 * Hook que devuelve la lista de empresas en un estado.
 *
 * Hace un request a `"/api/empresas"`, lo guarda en un estado, y lo devuelve
 * @param {*} initialState - Estado inicial a devolver antes de que finalice el fetch
 * @param {Array<*>} deps - Array de dependencias que se le pasan como 2do argumento a `useEffect`
 * @returns {Array<Objects>} Listado de empresas o `initialState`
 */
const useEmpresas = (initialState=null, deps=[]) => {
    const [empresas, setEmpresas] = useState(initialState);

    useEffect( () => {
        const getEmpresas = async () => {
            const respuesta = await fetch("/api/empresas");
            const {empresas} = await respuesta.json()
            setEmpresas(empresas)
        }
        getEmpresas();
    }, deps)

    return empresas;
}

export default useEmpresas;