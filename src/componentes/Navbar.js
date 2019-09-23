import React from 'react';
import LinkButton from '../componentes/LinkButton'
import { useSelector } from "react-redux";

import './styles/Navbar.css';
import logo from "./images/logo_ecobedo_medina1.png";
import opciones from "./images/icons8-menú-en-círculos-1002.png";
import menu_hamburguesa from "./images/icons8-menu-100.png";

const profileView = (Usuario, Nombres) => {
  return (
    <>
      <span className="mx-2 text-right" src="">
        <strong>{Usuario}</strong>
        <br />
        {`${Nombres}`}
      </span>
      <div className="circulo mx-2" />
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

  const { isLoggedIn, Usuario, Nombres} = useSelector(state => state.sesion);

  return (
    <div className="navbar py-2 px-4 d-flex justify-content-between align-items-center">
      <div className="d-flex align-items-center">
        <a className="ml-5" href="#" role="button">
          <img
            className="menu_hamburguesa"
            src={menu_hamburguesa}
            alt="MenuHamburguesa"
          />
        </a>
        <div className="mx-4">
          <img className="" src={logo} alt="LogoEM" />
        </div>
      </div>
      <div className="d-flex align-items-center">
        { isLoggedIn ? profileView(Usuario, Nombres) : loginButton() }
      </div>
    </div>
  );
}

export default Navbar;