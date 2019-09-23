import React from 'react';
import { Link } from 'react-router-dom';

function MenuItem(props) {
  
  return (
    <>
      ・
      <Link to={props.ruta}>
        {props.name}
      </Link>
      <ul className="pl-4">
        {props.children}
      </ul>
    </>
  );
}

export default MenuItem;