import React, { useState } from "react";
import { Redirect, useHistory } from "react-router-dom";
import Notify from "../componentes/Notify";
import useLogin from "../helpers/useLogin";
import "./styles/Login.css";
import logo from "../componentes/images/mifacturaperu.png";

const Login = ({ location }) => {
  const login = useLogin();
  const history = useHistory();
  const [redirect, setRedirect] = useState(false);

  const usernameInput = React.createRef();
  const passwordInput = React.createRef();

  const handleLoginClick = async e => {
    e.preventDefault();

    const username = usernameInput.current.value;
    const password = passwordInput.current.value;

    const status = await login(username, password);
    if (status !== true) return Notify(status.message, status.alertType);

    setRedirect(true);
  };

  const { from } = location.state || { from: "/dashboard" };

  if (redirect) return <Redirect to={from} />;

  return (
    <div className="container d-flex flex-column justify-content-between h-100">
      <div className="d-flex align-items-center">
        <img className="mr-5 mt-3" src={logo} height="120" width="100"></img>
        <h4 className=" mt-3">
          Aplicación Web para la Gestión y Emisión de Facturación Electrónica.
        </h4>
      </div>

      <form className="login__container" action="/api/auth/login" method="POST">
        <div className="form-group">
          <div className="d-flex">
            <i className="fas fa-user align-self-center mr-3"></i>
            <input
              className="input__linea"
              ref={usernameInput}
              placeholder="Usuario"
              name="username"
              type="text"
              autoFocus
            />
          </div>
        </div>
        <div className="form-group">
          <div className="d-flex">
            <i className="fas fa-lock align-self-center mr-3"></i>
            <input
              className="input__linea"
              ref={passwordInput}
              placeholder="Contraseña"
              name="password"
              type="password"
            />
          </div>
        </div>
        <input
          onClick={handleLoginClick}
          className="mt-3 boton__verdeOscuro--letrasLogin"
          type="submit"
          value="Iniciar Sesion"
        />
      </form>
      <div className="d-flex justify-content-end">
        <span className="align-self-center mb-2 mr-5">
          Contáctanos por los Teléfonos: (076) 633354 / 933 386 658 / 976 855
          366
        </span>

        <h6 className="align-self-center mr-1">Powered by</h6>
        <a
          href="https://www.contatrib.com/"
          className="align-self-center mb-2 mr-5"
          title="www.contatrib.com"
        >
          <img className="mb-2" src="/logoEM.png" height="40" width="160"></img>
        </a>
      </div>
    </div>
  );
};

export default Login;
