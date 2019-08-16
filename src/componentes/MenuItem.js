import React from 'react';
//import './Menu.css';

function MenuItem(props) {
  
  return (
    <>
      <a>{props.name}</a>
      <ul>
        {props.children}
      </ul>
    </>
  );
}

export default MenuItem;