import React from "react";
import ReactDOM from "react-dom";
import "../componentes/styles/Modal.css";

function Modal(props) {
  if (!props.isOpen) {
    return null;
  }
  return ReactDOM.createPortal(
    <div className="Modal" onKeyUp={props.handleKeyUp} onClick={props.onClose}>
      <div className="Modal__container" onClick={ e => e.stopPropagation() }>
        <button 
        className="Modal__close-button"
        onClick={props.onClose}
        >
            <i className="fa fa-window-close"></i>
        </button>
        {props.children}
      </div>
    </div>,
    document.getElementById("modal")
  );
}

export default Modal;
