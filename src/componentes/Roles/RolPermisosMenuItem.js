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
     * @param {Boolean} checked - Estado del checkbox
     * @param {Function} onChange - Handler del evento onChange del checkbox
     * @param {Boolean} disabled - Deshabilitar o no el checkbox
     * @param {String} tooltipText - **default:null** Este string se usará para mostrar un tooltip en el boton de *Activar todos*
     */
    const renderCheckbox = (checked, onChange, disabled, tooltipText=null) => {
        const showOnHover = (checked && !disabled && tooltipText) && "show-onhover"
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
                    <button title={tooltipText} onClick={()=>{}} className={`btn btn-sm btn-primary ${showOnHover}`} >
                        <i className="fas fa-check-double"/>
                    </button>
                </div>
            </div>
        )
    }

    const isMenuDisabled = disabledStates.Estado || !Estado.newState
    const collapseAttributes = children.length>0 && {
                                                        role:"button",
                                                        href: `#collapse${IdMenu}`,
                                                        ["data-toggle"]: "collapse",
                                                        ["aria-controls"]:`collapse${IdMenu}`
                                                    }
    return (
        <div className={"d-flex justify-content-between p-1"}>
            <div className="d-flex menu-nombre-width">
                {renderCheckbox( Estado.newState, handleRolMenuStateDecorator(IdMenu, "Estado"), disabledStates.Estado, (children.length>0) && `Activar todos los menús dentro de "${Nombre}"` )}
                <a className="d-flex align-self-stretch align-items-center w-100 ml-1" {...collapseAttributes} >
                    <span className={isMenuDisabled && "disabled"} >{Nombre}</span>
                </a>
            </div>
            <div className="d-flex justify-content-around menu-state-width">
                {renderCheckbox( List.newState, handleRolMenuStateDecorator(IdMenu, "List"), disabledStates.List, (children.length>0) && `Activar todos los "Ver" dentro de "${Nombre}"` )}
                {renderCheckbox( Insert.newState, handleRolMenuStateDecorator(IdMenu, "Insert"), disabledStates.Insert, (children.length>0) && `Activar todos los "Insertar" dentro de "${Nombre}"` )}
                {renderCheckbox( Update.newState, handleRolMenuStateDecorator(IdMenu, "Update"), disabledStates.Update, (children.length>0) && `Activar todos los "Editar" dentro de "${Nombre}"` )}
                {renderCheckbox( Delete.newState, handleRolMenuStateDecorator(IdMenu, "Delete"), disabledStates.Delete, (children.length>0) && `Activar todos los "Eliminar" dentro de "${Nombre}"` )}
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