import React from 'react';
import Menu from './componentes/Menu';

function Layout(props) {

  return (
    <>
      <Menu/>
      {props.children}
    </>
  );
}

export default Layout;