import React from 'react';
import { Link } from 'react-router-dom';

function MenuItem({ children, Ruta, Nombre }) {

  const subMenuList =
    children.length === 0
    ? null
    : (
        <ul className="pl-4">
          {children}
        </ul>
      )
  
  return (
    <>
      <div className="d-flex align-items-center">
        ・
        <Link to={Ruta}>
          {Nombre}
        </Link>
      </div>
      {subMenuList}
    </>
  );
}

export default MenuItem;