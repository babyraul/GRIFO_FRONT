import React from 'react';
import { connect } from "react-redux";
import { guardar_sesion } from "../redux/actions"

const Login = ( { guardar_sesion } ) => {

	//const [username, setUsername] = useState("");
    //const [password, setPassword] = useState("");
    let username = React.createRef();
    let password = React.createRef();

    const login = async e => {
        e.preventDefault();
        const login_data = {
            username: username.current.value,
            password: password.current.value
        }
        const respuesta = await fetch("/api/auth/login", {
            method: "POST",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(login_data)
        })
        const sesion = await respuesta.json();
        guardar_sesion(sesion);
    }

    return (
        <div className="p-5 d-flex justify-content-center">
            <div className="p-4 card">
                <form className="card-body" action="/api/auth/login" method="POST">
                    <div className="form-group">
                        <input ref={username} placeholder="Usuario" name="username" type="text"/>
                    </div>
                    <div className="form-group">
                        <input ref={password} placeholder="Contraseña" name="password" type="password"/>
                    </div>
                    <input onClick={login} className="mt-3 w-100 btn btn-primary" type="submit" value="Iniciar Sesion"/>
                </form>
            </div>
        </div>
    );
}

export default connect(
    null,
    { guardar_sesion }
)(Login);