import React from 'react';

function Landing({sesion}) {

  return (
    <>
      {sesion.Usuario} {sesion.Nombres}
    </>
  );
}

export default Landing;