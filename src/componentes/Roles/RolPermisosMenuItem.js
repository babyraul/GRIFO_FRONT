import React from 'react';
import './RolPermisosMenuItem.css'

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

    const renderCheckbox = (state, isDisabled, handleOnChange) => {
        const ifDisabledAttr = isDisabled && {disabled:true}
        return  (
            <label className="label align-self-stretch">
                <div className="toggle">
                    <input className="toggle-state" type="checkbox" {...ifDisabledAttr} checked={state} onChange={handleOnChange} />
                    <div className="toggle-inner">
                    <div className="indicator"></div>
                    </div>
                    <div className="active-bg"></div>
                </div>
            </label>
        )
    }

    const isMenuDisabled = disabledStates.Estado || !Estado.newState
    const href = children.length>0 && {href: `#collapse${IdMenu}`}
    return (
        <div className={"d-flex justify-content-between p-1"}>
            <div className="d-flex align-items-center menu-nombre-width">
                {renderCheckbox( Estado.newState, disabledStates.Estado, handleRolMenuStateDecorator(IdMenu, "Estado") )}
                <a className="d-flex align-self-stretch align-items-center w-100 ml-1" data-toggle="collapse" {...href}><span className={isMenuDisabled && "disabled"} >{Nombre}</span></a>
            </div>
            <div className="d-flex justify-content-around menu-state-width">
                {renderCheckbox( List.newState, disabledStates.List, handleRolMenuStateDecorator(IdMenu, "List") )}
                {renderCheckbox( Insert.newState, disabledStates.Insert, handleRolMenuStateDecorator(IdMenu, "Insert") )}
                {renderCheckbox( Update.newState, disabledStates.Update, handleRolMenuStateDecorator(IdMenu, "Update") )}
                {renderCheckbox( Delete.newState, disabledStates.Delete, handleRolMenuStateDecorator(IdMenu, "Delete") )}
            </div>
            <div className="permisos-width">
                {Permisos.map( ({IdPermiso, Nombre}, index) => {
                    const {newState} = RolPermisosState[IdPermiso]
                    return (
                        <div key={IdPermiso} className={`d-flex justify-content-between ${index==0 ? "" : "border-top" /* No aplicar borde en el primer permiso */}`} >
                            <span className={isMenuDisabled && "disabled"}>{Nombre}</span>
                            {renderCheckbox( newState, isMenuDisabled, handleRolPermisoStateDecorator(IdPermiso) )}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default RolPermisosMenuItem