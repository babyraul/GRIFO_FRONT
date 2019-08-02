import React from 'react';
import Menu from './componentes/Menu';
import Navbar from './componentes/Navbar';
import "./componentes/styles/Menu.css";

function Layout(props) {
  return (
    <>
      <div className="vh-100">
        <div className="row">
          <Navbar />
        </div>
        <div className="d-flex justify-content-start h-100">
          <div className="Menu p-3 align-self-stretch">
            <Menu />
          </div>
          <div className="container mt-5">
            {props.children}
          </div>
        </div>
      </div>
    </>
  );
}

export default Layout;
