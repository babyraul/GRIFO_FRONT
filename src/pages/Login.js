import React from "react";
import { useHistory } from "react-router-dom";
import Notify from "../componentes/Notify";
import useLogin from "../helpers/useLogin";
import "./styles/Login.css";
import logo from "../componentes/images/mifacturaperu.png";
import publicidad from "../pages/images/login.jpg";

const Login = ({ location }) => {
  const login = useLogin();
  const history = useHistory();

  const usernameInput = React.createRef();
  const passwordInput = React.createRef();

  const handleLoginClick = async e => {
    e.preventDefault();

    const username = usernameInput.current.value;
    const password = passwordInput.current.value;

    const status = await login(username, password);
    if (status !== true) return Notify(status.message, status.alertType);

    const { from } = location.state || { from: "/dashboard" };
    history.push(from);
  };

  return (
    <div className="login__padre">
      <div id="login__body">
        <div className="login__publicidad">
          <img src={publicidad} />
        </div>

        <div className="login__principal">
          <div className="login__hijo__central">
          <div className="d-flex align-items-center flex-column">
        <img className="" src={logo} height="160" width="140"></img>
        {/* <h6 className="mt-1">¡Bienvenido a Mi Factura Perú!</h6> */}
        <h6 className="mt-2">Sistema de Facturación Electrónica</h6>
      </div>
            <form
              className="login__container"
              action="/api/auth/login"
              method="POST"
            >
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
                <so className="ml-5"></so>
              </div>
              <input
                onClick={handleLoginClick}
                className="mt-3 boton__verdeOscuro--letrasLogin"
                type="submit"
                value="Iniciar Sesion"
              />
            </form>
          </div>
        </div>
      </div>

      <div id="login__footer">
        <div>
          <span className="align-self-center mb-2 mr-5">
            Contáctanos por los Teléfonos: (076) 633354 / 933 386 658 / 976 855
            366
          </span>
        </div>
        <div className="d-flex align-items-center mt-2">
          <span className="align-self-center mr-1">Powered by</span>
          <a
            href="https://www.contatrib.com/"
            className="align-self-center"
            title="www.contatrib.com"
          >
            <img className="align-self-center" src="/logoEM.png" height="30" width="117"></img>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Login;
