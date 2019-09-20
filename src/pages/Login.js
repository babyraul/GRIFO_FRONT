import React from 'react';
import Notify from '../componentes/Notify'
import useLogin from '../helpers/useLogin'

const Login = ({history}) => {

    const login = useLogin();

    let usernameInput = React.createRef();
    let passwordInput = React.createRef();

    const handleLoginClick = async e => {
        e.preventDefault();

        const username = usernameInput.current.value;
        const password = passwordInput.current.value;

        const status = await login(username, password);
        if (status !== true) return Notify(status.message, status.alertType);
        history.push("/")
    }

    return (
        <div className="p-5 d-flex justify-content-center">
            <div className="p-4 card">
                <form className="card-body" action="/api/auth/login" method="POST">
                    <div className="form-group">
                        <input ref={usernameInput} placeholder="Usuario" name="username" type="text"/>
                    </div>
                    <div className="form-group">
                        <input ref={passwordInput} placeholder="Contraseña" name="password" type="password"/>
                    </div>
                    <input onClick={handleLoginClick} className="mt-3 w-100 btn btn-primary" type="submit" value="Iniciar Sesion"/>
                </form>
            </div>
        </div>
    );
}


export default Login;