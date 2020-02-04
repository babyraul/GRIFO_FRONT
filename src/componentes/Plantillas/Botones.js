import React from "react";
import "./Estilos.css";

export const BotonGuardar = function(props) {
  return (
    <>
      <button className="boton__verdeClaro" title="Guardar" {...props}>
        <i class="far fa-save" /> {props.children}
      </button>
    </>
  );
};

export const BotonGuardarLetras = function(props) {
  return (
    <>
      <button className="boton__verdeClaro--letras" title="Guardar" {...props}>
        <span>Guardar</span> {props.children}
      </button>
    </>
  );
};

export const BotonGenericoLetrasVerdeClaro = function(props) {
  return (
    <>
      <button className="boton__verdeClaro--letras" {...props}>
         {props.children}
      </button>
    </>
  );
};

export const BotonCancelarLetras = function(props) {
    return (
      <>
        <button className="boton__cancelar--letras" title="Cancelar" {...props}>
          <span>Cancelar</span> {props.children}
        </button>
      </>
    );
  };

export const BotonCancelar = function(props) {
    return (
      <>
        <button className="boton__pequeno--y" title="Cancelar" {...props}>
        <i class="fas fa-arrow-left"></i> {props.children}
        </button>
      </>
    );
  };

  export const BotonBuscar = function(props) {
    return (
      <>
        <button className="boton__pequeno--g" title="Buscar" {...props}>
        <i class="fas fa-download"></i> {props.children}
        </button>
      </>
    );
  };

  export const BotonEditar = function(props) {
    return (
      <>
        <button className="boton__outline-pequeno--y" title="Editar" {...props}>
        <i class="fas fa-edit"></i> {props.children}
        </button>
      </>
    );
  };
