import React from "react";
import ReactDOM from "react-dom";
import "../componentes/styles/Modal.css";

function Modal({isOpen, handleKeyUp, onClose, children, title}) {
  if (!isOpen) {
    return null;
  }

  const _handleKeyUp = handleKeyUp || (
    e => {
      if (e.key === "Escape")
        onClose()
    }
  )

  return ReactDOM.createPortal(
    <div className="Modal" onKeyUp={_handleKeyUp} onMouseDown={onClose} tabIndex='-1'>
      <div className="Modal__container" onMouseDown={ e => e.stopPropagation() }>
      <div className="modal-header">
      <h5 className="modal-header-title">{title}</h5>
        <button
         className="close" 
          onClick={onClose}
          autoFocus={true}
        >
            <i className="fa fa-window-close"></i>
        </button>
        </div>
        {children}
      </div>
    </div>,
    document.getElementById("modal")
  );
}

export default Modal;
