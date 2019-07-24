import React from 'react';
import Menu from './componentes/Menu';
import Navbar from './componentes/Navbar';

function Layout(props) {

  return (
    <>
      <Navbar/>
      <Menu/>
      {props.children}
    </>
  );
}

export default Layout;