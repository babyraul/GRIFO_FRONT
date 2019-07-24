import React from 'react';
import Menu from './componentes/Menu';
import Navbar from './componentes/Navbar';
import "./componentes/styles/Menu.css";

function Layout(props) {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <Navbar />
        </div>
        <div className="row">
          <div className="col-3 Menu">
            <Menu />
          </div>
          <div className="col-9">{props.children}</div>
        </div>
      </div>
    </>
  );
}

export default Layout;
