import React from 'react';
import { Link } from 'react-router-dom';

function MenuItem({ children, Ruta, Nombre }) {

  const itemLink = (
    Ruta === null
    ? <a>{Nombre}</a>
    : <Link to={Ruta}>{Nombre}</Link>
  )

  const subMenuList = (
    children.length === 0
    ? null
    : (
        <ul className="pl-4">
          {children}
        </ul>
      )
  )
  
  return (
    <>
      <div className="d-flex align-items-center">
        ・
        {itemLink}
      </div>
      {subMenuList}
    </>
  );
}

export default MenuItem;