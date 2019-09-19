import React from 'react';
import { useSelector } from "react-redux";

import './styles/Navbar.css';
import logo from "./images/logo_ecobedo_medina1.png";
import opciones from "./images/icons8-menú-en-círculos-1002.png";
import menu_hamburguesa from "./images/icons8-menu-100.png";

const Navbar = () => {

  const {Usuario, Nombres, Apellidos} = useSelector(state => state.sesion);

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
      </div>
    </div>
  );
}

export default Navbar;