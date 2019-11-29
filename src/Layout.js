import React from 'react';
import Menu from './componentes/Menu';
import Navbar from './componentes/Navbar';
import useGetSesion from "./helpers/useGetSesion";
import "./componentes/styles/Menu.css";

function Layout({ children }) {

  useGetSesion(); // Obtener la sesion y guardarla en la store de Redux

  return (
    <>
      <Navbar />
      <div className="d-flex justify-content-start h-100">
        <div id="Menu" className="p-3 align-self-stretch vh-height-overflow collapse">
          <Menu />
        </div>
        <div className="w-100 vh-height-overflow">
          {children}
        </div>
      </div>
    </>
  );
}

export default Layout;