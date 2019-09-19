import { useDispatch } from "react-redux";
import { guardar_sesion } from "../redux/actions"

const useLogin = () => {

    const dispatch = useDispatch();

    return async (username, password) => {

        const login_data = { username, password };
        const respuesta = await fetch("/api/auth/login", {
            method: "POST",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(login_data)
        })

        switch (respuesta.status) {
            case 401:   return ["No autorizado!"    , "Usuario o contraseña incorrecto"];
            case 400:   return ["Incompleto!"       , "Usuario o contraseña está vacío"];
            default:    return ["Error inesperado"  , `status: ${respuesta.status}`];
            case 200:   break;  // continuar, login exitoso
        }

        const sesion = await respuesta.json();

        dispatch(
            guardar_sesion(
                {...sesion, isLoggedIn: true}
            )
        );
        return true
    }

}

export default useLogin;