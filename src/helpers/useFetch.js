import {useState, useEffect} from 'react';
import Notify from '../componentes/Notify';
import validarStatusCode from './validarStatusCode';

/**
 * Hook que hace un get al `url` especificado,
 * chequea el **Status Code** y notifica en caso de error,
 * y el resultado lo guarda en un estado y lo devuelve el estado.
 *
 * @param {String} url - url donde se hará un simple Get
 * @param {*} initialState - Estado inicial a devolver antes de que finalice el fetch
 * @param {Array<*>} deps - Array de dependencias que se le pasan como 2do argumento a `useEffect`
 */
const useFetch = (url, options={}, initialState=null, deps=[]) => {
    const [data, setData] = useState(initialState);

    useEffect( () => {
        const controller = new AbortController();
        const {signal} = controller;
        (async () => {
            const respuesta = await fetch(url, {...options, signal})
            .catch( error => {
                if (error.name === "AbortError") return

                console.error(error);
                Notify("Hubo un problema en la comunicación con el servidor", "error")
                return
            })
            if (! validarStatusCode(respuesta, options)) return

            const data = await respuesta.json()
            setData(data)
        })()
        return () => controller.abort()
    }, deps)

    return data;
}

export default useFetch;