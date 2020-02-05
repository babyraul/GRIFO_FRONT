import React from "react";
import ReactDOM from "react-dom";
import "../componentes/styles/Modal.css";

function Modal({isOpen, handleKeyUp, onClose, children}) {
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
        <button
          className="Modal__close-button"
          onClick={onClose}
          autoFocus={true}
        >
            <i className="fa fa-window-close"></i>
        </button>
        {children}
      </div>
    </div>,
    document.getElementById("modal")
  );
}

export default Modal;
