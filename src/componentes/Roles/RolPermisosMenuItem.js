import React from 'react';
import './RolPermisosMenuItem.css'
import CheckboxToggle from '../CheckboxToggle';

const RolPermisosMenuItem = ({
                                RolPermisosMenu,
                                RolMenusStates,
                                RolPermisosState,
                                setRolMenusStates,
                                setRolPermisosState,
                                disabledStates,
                            }) => {

	const handleRolMenuStateDecorator = (IdMenu, campo) => {
		return event => {
			const newRolMenuState = {...RolMenusStates};
			newRolMenuState[IdMenu][campo].newState = event.target.checked;
			setRolMenusStates(newRolMenuState);
		}
	}

	const handleRolPermisoStateDecorator = (IdPermiso) => {
		return event => {
			const newRolPermisosState = {...RolPermisosState};
			newRolPermisosState[IdPermiso].newState = event.target.checked;
			setRolPermisosState(newRolPermisosState);
		}
    }

    const {IdMenu, Nombre, Permisos, children} = RolPermisosMenu;
    const {Estado, Insert, Update, List, Delete} = RolMenusStates[IdMenu];

    /**
     * 
     * @param {Object} checked 
     * @param {Boolean} disabled 
     * @param {Function} onChange 
     */
    const renderCheckbox = (checked, onChange, disabled) => {
        const hover = (checked && !disabled) && "btn-hover"
        return  (
            <div className="checkbox d-flex align-items-stretch">
                <CheckboxToggle
                    {...{
                        checked,
                        onChange,
                        disabled,
                    }}
                />
                <div className="align-self-center" style={{position: "relative"}}>
                    <button title={`Activar todo en ${Nombre}`} onClick={()=>{}} className={`btn btn-sm btn-primary ${hover}`} >
                        <i className="fas fa-check-double"/>
                    </button>
                </div>
            </div>
        )
    }

    const isMenuDisabled = disabledStates.Estado || !Estado.newState
    const href = children.length>0 && {href: `#collapse${IdMenu}`}
    return (
        <div className={"d-flex justify-content-between p-1"}>
            <div className="d-flex menu-nombre-width">
                {renderCheckbox( Estado.newState, handleRolMenuStateDecorator(IdMenu, "Estado"), disabledStates.Estado )}
                <a className="d-flex align-self-stretch align-items-center w-100 ml-1" data-toggle="collapse" {...href}><span className={isMenuDisabled && "disabled"} >{Nombre}</span></a>
            </div>
            <div className="d-flex justify-content-around menu-state-width">
                {renderCheckbox( List.newState, handleRolMenuStateDecorator(IdMenu, "List"), disabledStates.List )}
                {renderCheckbox( Insert.newState, handleRolMenuStateDecorator(IdMenu, "Insert"), disabledStates.Insert )}
                {renderCheckbox( Update.newState, handleRolMenuStateDecorator(IdMenu, "Update"), disabledStates.Update )}
                {renderCheckbox( Delete.newState, handleRolMenuStateDecorator(IdMenu, "Delete"), disabledStates.Delete )}
            </div>
            <div className="permisos-width">
                {Permisos.map( ({IdPermiso, Nombre}, index) => {
                    const {newState} = RolPermisosState[IdPermiso]
                    return (
                        <div key={IdPermiso} className={`d-flex justify-content-between ${index==0 ? "" : "border-top" /* No aplicar borde en el primer permiso */}`} >
                            <span className={isMenuDisabled && "disabled"}>{Nombre}</span>
                            {renderCheckbox( newState, handleRolPermisoStateDecorator(IdPermiso), isMenuDisabled )}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default RolPermisosMenuItem