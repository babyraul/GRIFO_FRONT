import React from 'react';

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