import React from 'react'
import "./styles/CheckboxToggle.css"

export default ({checked, onChange, disabled}) => (
    <label className="checkbox-toggle">
        <div className="toggle">
            <input className="toggle-state" type="checkbox" checked={checked} onChange={onChange} disabled={disabled} />
            <div className="toggle-inner">
                <div className="indicator"/>
            </div>
            <div className="active-bg"/>
        </div>
    </label>
)