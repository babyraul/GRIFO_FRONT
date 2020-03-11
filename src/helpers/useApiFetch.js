import {useState, useEffect} from 'react';
import apiFetch from './apiFetch';

const makeFetch = async (url, estadosEsperados, fetchOptions, setData) => {
    const {data_tables, error} = await apiFetch(url, estadosEsperados, fetchOptions);
    if (error) return;
    setData(data_tables);
}

/**
 * Hook wrapper para apiFetch
 * @param {String} url - Se le pasa directamente al apiFetch()
 * @param {Array<String>} estadosEsperados - **default: []**. Array de los *estados* a validar. Se le pasa directamente al apiFetch()
 * @param {Object} fetchOptions - Opciones para el fetch. Se le asigna la propiedad `signal` y se le pasa al apiFetch()
 * @param {*} initialState - Estado inicial a devolver antes de que finalice el apiFetch()
 * @param {Array<*>} deps - Array de dependencias para el `useEffect`.
 * Cuando cambie algunas de las dependencias se vuelve a realizar el apiFetch()
 */
const useApiFetch = (url, estadosEsperados=[], fetchOptions={}, initialState=null, deps=[]) => {
    const [data, setData] = useState(initialState);

    useEffect( () => {
        const controller = new AbortController();
        makeFetch(url, estadosEsperados, {...fetchOptions, signal: controller.signal}, setData);
        return () => controller.abort()
    }, deps)

    return data;
}

export default useApiFetch;