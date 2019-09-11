import React from 'react';
import './styles/Navbar.css';
import logo from "./images/logo_ecobedo_medina1.png";
import opciones from "./images/icons8-menú-en-círculos-1002.png";
import menu_hamburguesa from "./images/icons8-menu-100.png";
import { connect } from "react-redux";

const Navbar = ({usuario, nombres, apellidos}) => {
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
          <strong>{usuario}</strong>
          <br />
          <i>{`${nombres} ${apellidos}`}</i>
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

const mapStateToProps = state => {
  return {
    nombres: state.sesion.Nombres,
    apellidos: state.sesion.Apellidos,
    usuario: state.sesion.Usuario
  };
};

export default connect(mapStateToProps)(Navbar);
