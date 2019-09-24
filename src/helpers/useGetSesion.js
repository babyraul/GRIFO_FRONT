import { useSelector, useDispatch } from "react-redux";
import { guardar_sesion } from "../redux/actions"

const useGetSesion = async () => {

    const dispatch = useDispatch();
    const sesion = useSelector(state => state.sesion);

    // Salir si ya hay una sesion o aún se está cargando
    if (sesion.isLoggedIn !== null || sesion.loading === true)
        return sesion

    /**
     * Funcion asincrona que obtiene la sesión y la guarda en la store de Redux.
     * Al resolverse la promesa devuelve la sesión.
     */
    const getSesionAsync = async () => {
        const respuesta = await fetch("/api/auth/sesion");
        let sesionReceived = await respuesta.json();
        const isLoggedIn = (sesionReceived.error === undefined);

        if (!isLoggedIn)
            sesionReceived = {}

        const newSesion = {...sesionReceived, isLoggedIn: isLoggedIn, loading: false}

        dispatch( guardar_sesion(newSesion) );

        return newSesion;
    }

    // Guardar en la store, el estado de que se está cargando la sesión, y la promesa que al resolver devolverá la sesión
    const promiseGetSesion = getSesionAsync();
    dispatch(
        guardar_sesion(
            {loading: true, promiseGetSesion: promiseGetSesion}
        )
    );

}

export default useGetSesion;