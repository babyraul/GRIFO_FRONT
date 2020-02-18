import React from 'react'
import "./styles/MostrarCampo.css"

const MostrarCampo = ({label, value, ...props}) => {
    return (
        <div className="mostrar_campo form-group">
            <label>{label}</label>
            <div {...props}>{value}</div>
        </div>
    )
}

export default MostrarCampo;