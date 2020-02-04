import React from "react";
import "./Estilos.css";

export const BotonGuardar = function({children, ...props}) {
  return (
    <>
      <button className="boton__verdeClaro" title="Guardar" {...props}>
        <i className="far fa-save" /> {children}
      </button>
    </>
  );
};

export const BotonGuardarLetras = function({children, ...props}) {
  return (
    <>
      <button className="boton__verdeClaro--letras" title="Guardar" {...props}>
        <span>Guardar</span> {children}
      </button>
    </>
  );
};

export const BotonGenericoLetras = function({children, ...props}) {
  return (
    <>
      <button className="boton__verdeClaro--letras" {...props}>
         {children}
      </button>
    </>
  );
};

export const BotonCancelarLetras = function({children, ...props}) {
    return (
      <>
        <button className="boton__cancelar--letras" title="Cancelar" {...props}>
          <span>Cancelar</span> {children}
        </button>
      </>
    );
  };

export const BotonCancelar = function({children, ...props}) {
    return (
      <>
        <button className="boton__pequeno--y" title="Cancelar" {...props}>
        <i className="fas fa-arrow-left"></i> {children}
        </button>
      </>
    );
  };

  export const BotonBuscar = function({children, ...props}) {
    return (
      <>
        <button className="boton__pequeno--g" title="Buscar" {...props}>
        <i className="fas fa-download"></i> {children}
        </button>
      </>
    );
  };

  export const BotonEditar = function({children, ...props}) {
    return (
      <>
        <button className="boton__outline-pequeno--y" title="Editar" {...props}>
        <i className="fas fa-edit"></i> {children}
        </button>
      </>
    );
  };
