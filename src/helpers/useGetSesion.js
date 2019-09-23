import { useSelector, useDispatch } from "react-redux";
import { guardar_sesion } from "../redux/actions"

const useGetSesion = async () => {

    const dispatch = useDispatch();
    const sesion = useSelector(state => state.sesion);

    // Salir si ya hay una sesion o aún se está cargando
    if (sesion.isLoggedIn !== null || sesion.loading === true)
        return sesion

    const promiseGetSesion = fetch("/api/auth/sesion");
    dispatch(
        guardar_sesion(
            {loading: true, promiseGetSesion: promiseGetSesion}
        )
    );
    const respuesta = await promiseGetSesion;
    let sesionReceived = await respuesta.json();
    const isLoggedIn = (sesionReceived.error === undefined);

    if (!isLoggedIn)
        sesionReceived = {}

    dispatch(
        guardar_sesion(
            {...sesionReceived, isLoggedIn: isLoggedIn, loading: false, promiseGetSesion: promiseGetSesion}
        )
    );

}

export default useGetSesion;