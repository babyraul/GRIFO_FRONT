import { useSelector, useDispatch } from "react-redux";
import { guardar_sesion } from "../redux/actions"

const useGetSesion = async () => {

    const dispatch = useDispatch();
    const sesion = useSelector(state => state.sesion);

    if (sesion.isLoggedIn) return sesion

    const respuesta = await fetch("/api/usuarios/sesion");
    const sesionReceived = await respuesta.json();
    if (sesionReceived.error) return

    dispatch(
        guardar_sesion(
            {...sesionReceived, isLoggedIn: true}
        )
    );

}

export default useGetSesion;