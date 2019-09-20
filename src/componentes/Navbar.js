import React from 'react';
import LinkButton from '../componentes/LinkButton'
import { useSelector } from "react-redux";

import './styles/Navbar.css';
import logo from "./images/logo_ecobedo_medina1.png";
import opciones from "./images/icons8-menú-en-círculos-1002.png";
import menu_hamburguesa from "./images/icons8-menu-100.png";

const profileView = (Usuario, Nombres, Apellidos) => {
  return (
    <>
      <p className="avatar" src="">
        <strong>{Usuario}</strong>
        <br />
        <i>{`${Nombres} ${Apellidos}`}</i>
      </p>
      <div className="">
        <div className="circulo" />
      </div>
      <div className="">
        <a>
          <img className="opciones" src={opciones} alt="Opciones" />
        </a>
      </div>
    </>
  )
}

const loginButton = () => {
  return (
    <LinkButton to="/login" className="btn btn-primary mr-3" type="button">
      Iniciar Sesión
    </LinkButton>
  )
}

const Navbar = () => {

  const { isLoggedIn, Usuario, Nombres, Apellidos} = useSelector(state => state.sesion);

  return (
    <div className="navbar d-flex justify-content-between">
      <div className="d-flex justify-content-between">
        <a>
          <img
            className="menu_hamburguesa"
            src={menu_hamburguesa}
            alt="MenuHamburguesa"
          />
        </a>
        <div className="">
          <img className="logo" src={logo} alt="LogoEM" />
        </div>
      </div>
      <div className="d-flex justify-content-end">
        { isLoggedIn ? profileView(Usuario, Nombres, Apellidos) : loginButton() }
      </div>
    </div>
  );
}

export default Navbar;