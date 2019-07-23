import React from 'react';

function MenuItem(props) {
  
  return (
    <>
      <h1>{props.name}</h1>
      <ul>
        {props.children}
      </ul>
    </>
  );
}

export default MenuItem;