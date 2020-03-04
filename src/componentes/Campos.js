import React from 'react'
import "./styles/Campos.css"

export const CampoInput = ({label, ...props}) => {
    return (
        <div className="campo_input">
            <label>{label}
                <div><input {...props} /></div>
            </label>
        </div>
    )
}

export const CampoVer = ({label, value, ...props}) => {
    return (
        <div className="campo_ver form-group">
            <label>{label}</label>
            <div {...props}>{value}</div>
        </div>
    )
}