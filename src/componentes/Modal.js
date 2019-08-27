import React from "react";
import ReactDOM from "react-dom";
import "../componentes/styles/Modal.css";

function Modal(props) {
  if (!props.isOpen) {
    return null;
  }
  return ReactDOM.createPortal(
    <div className="Modal" onKeyUp={props.handleKeyUp}>
      <div className="Modal__container">
        <button 
        className="Modal__close-button"
        onClick={props.onClose}
        >
            X
        </button>
        {props.children}
      </div>
    </div>,
    document.getElementById("modal")
  );
}

export default Modal;
