import React from "react";
import "./Estilos.css";

export const BotonGuardar = function({children, className, ...props}) {
  return (
    <>
      <button className={`boton__verdeClaro ${className || ""}`} title="Guardar" {...props}>
        <i className="far fa-save" /> {children}
      </button>
    </>
  );
};

export const BotonGuardarLetras = function({children, className, ...props}) {
  return (
    <>
      <button className={`boton__verdeClaro--letras ${className || ""}`} title="Guardar" {...props}>
        <span>Guardar</span> {children}
      </button>
    </>
  );
};

export const BotonGenericoLetras = function({children, className, ...props}) {
  return (
    <>
      <button className={`boton__verdeClaro--letras ${className || ""}`} {...props}>
         {children}
      </button>
    </>
  );
};

export const BotonCancelarLetras = function({children, className, ...props}) {
    return (
      <>
        <button className={`boton__cancelar--letras ${className || ""}`} title="Cancelar" {...props}>
          <span>Cancelar</span> {children}
        </button>
      </>
    );
  };

export const BotonCancelar = function({children, className, ...props}) {
    return (
      <>
        <button className={`boton__pequeno--y ${className || ""}`} title="Cancelar" {...props}>
        <i className="fas fa-arrow-left"></i> {children}
        </button>
      </>
    );
  };

  export const BotonBuscar = function({children, className, ...props}) {
    return (
      <>
        <button className={`boton__pequeno--g ${className || ""}`} title="Buscar" {...props}>
        <i className="fas fa-download"></i> {children}
        </button>
      </>
    );
  };

  export const BotonEditar = function({children, className, ...props}) {
    return (
      <>
        <button className={`boton__outline-pequeno--y ${className || ""}`} title="Editar" {...props}>
        <i className="fas fa-edit"></i> {children}
        </button>
      </>
    );
  };
