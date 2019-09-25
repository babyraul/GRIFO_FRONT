import React from 'react';
import Menu from './componentes/Menu';
import Navbar from './componentes/Navbar';
import useGetSesion from "./helpers/useGetSesion";
import "./componentes/styles/Menu.css";

function Layout({ children }) {

  useGetSesion(); // Obtener la sesion y la guardarla en la store de Redux

  return (
    <>
    <div>
        <nav className="navbar navbar-light" style="background-color: #e3f2fd;">
            
        </nav>
    </div>
    <div>
        {children}
    </div>
    </>
  );
}

export default Layout;