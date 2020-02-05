import React from 'react'
import "./styles/MostrarCampo.css"

const MostrarCampo = ({label, value, ...props}) => {
    return (
        <div className="mostrar__campo form-group ml-5 mr-5">
            <label>{label}</label>
            <div {...props}>{value}</div>
        </div>
    )
}

export default MostrarCampo;