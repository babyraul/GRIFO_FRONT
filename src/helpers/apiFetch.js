import Notify from '../componentes/Notify'

/**
 * Fetch wrapper con catch de errores incluido para una fácil comunicacion con el **db.query()** de la API.
 * Usando Noty para mostrar los mensajes de _estado.
 * @param {String} url - Se le pasa directamente al fetch()
 * @param {Array<String>} estadoNombreList - **default: []**. Array de los *estados* a comprobar en orden si son true,
 * de lo contrario mostrar el error. Por ejemplo: ["_estado_usuarios_list"]
 * @param {Object} fetchOptions - Opciones para el fetch. Se le pasa directamente al fetch()
 *
 * Para nombrar parámetros me guié de https://developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope/fetch
 */
const apiFetch = async (url, estadoNombreList=[], fetchOptions={}) => {

    let respuesta;
    try {
        respuesta = await fetch(url, fetchOptions);
    } catch (error) {
        console.error(error);
        Notify("Hubo un problema en la comunicación con el servidor", "error")
        return{error};
    }

    let data_tables, headers;
    try {
        [data_tables, headers] = await respuesta.json();
    } catch (error) {
        console.error(error);
        console.error(respuesta);
        Notify("Respuesta mal formada:\n", "error")
        return {error}
    }

    let error = false;

    // Devolver resultado, ya que no hay _estados que comprobar
    if (estadoNombreList.length === 0)
        return {data_tables, headers, error}

    /**************************************
     * COMPROBACION DE ERRORES EN ESTADOS *
     **************************************/

    // Cuando falla el procedimiento almacenado o se envía un error con construirEstado(), arrojará un solo estado llamado "_estado"
    if (headers.length > 0 && headers[0]._estado)
        error = headers[0]._estado
    else {
        // Cuando no concuerda la cantidad de estados
        if (headers.length !== estadoNombreList.length) {
            console.warn(`La cantidad de _estados recibidos desde "${url}" no concuerda con lo esperado`)
            console.warn(headers, estadoNombreList)
        }
        /**
         * Comprobar que sean `true` todos los estados...
         * de lo contrario, guardar el estado en la variable `error`
         */
        estadoNombreList.some( (estadoNombre, i) => {
            const header = headers[i]
            const estado = ( header && header[estadoNombre] )
            if (!estado) {
                console.error(`Se esperaba recibir el index:estado -> ${i}:${estadoNombre}`)
                error = "Hubo un error: no se recibió la información esperada";
                return true // Hubo error
            }
            const isError = estado !== true
            if (isError)
                error = estado;
            return isError;
        })
    }

    if (error)
        Notify(error, "error")

    return {data_tables, headers, error}
}

export default apiFetch;