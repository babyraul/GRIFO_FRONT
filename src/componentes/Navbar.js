import React from 'react';
import LinkButton from '../componentes/LinkButton'
import { withRouter } from 'react-router-dom'
import { useSelector, useDispatch } from "react-redux";
import { borrar_sesion } from "../redux/actions"

import './styles/Navbar.css';
import logo from "./images/logo_ecobedo_medina1.png";
import opciones from "./images/icons8-menú-en-círculos-1002.png";
import menu_hamburguesa from "./images/icons8-menu-100.png";


const ProfileView = withRouter(({Usuario, Nombres, history}) => {

  const dispatch = useDispatch();

  const handleLogOut = async () => {
    const respuesta = await fetch("/api/auth/logout", {method: "POST"})

    switch (respuesta.status) {
      case 401:   console.log("No existe sesión"); break;
      case 200:   break;
      default:    console.log("Hubo un error al cerrar sesión. Status:"+respuesta.status)
    }
    dispatch( borrar_sesion() );
    history.push("/login");
  }

  return (
    <>
      <span className="mx-2 text-right" src="">
        <strong>{Usuario}</strong>
        <br />
        {`${Nombres}`}
      </span>
      <div className="circulo mx-2" />
      <div className="dropdown">
        <a className="" href="#" role="button" id="dropdownMenuLink" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
          <img className="opciones mx-2" src={opciones} alt="Opciones" />
        </a>

        <div className="dropdown-menu dropdown-menu-right" aria-labelledby="dropdownMenuLink">
          <a className="dropdown-item" onClick={handleLogOut}>Cerrar Sesión</a>
        </div>
      </div>
    </>
  )
})

const LoginButton = () => {
  return (
    <LinkButton to="/login" className="btn btn-primary mr-3" type="button">
      Iniciar Sesión
    </LinkButton>
  )
}

const Navbar = () => {

  const {isLoggedIn, Usuario, Nombres} = useSelector(state => state.sesion);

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
        { isLoggedIn ? <ProfileView Usuario={Usuario} Nombres={Nombres}/> : <LoginButton/> }
      </div>
    </div>
  );
}

export default Navbar;