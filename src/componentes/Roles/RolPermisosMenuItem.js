import React from 'react';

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

    const isMenuDisabled = disabledStates.Estado || !Estado.newState
    const isMenuDisabledAttr   = isMenuDisabled        && {disabled:true}

    const isEstadoDisabledAttr = disabledStates.Estado && {disabled:true}
    const isListDisabledAttr   = disabledStates.List   && {disabled:true}
    const isInsertDisabledAttr = disabledStates.Insert && {disabled:true}
    const isUpdateDisabledAttr = disabledStates.Update && {disabled:true}
    const isDeleteDisabledAttr = disabledStates.Delete && {disabled:true}


    const href = children.length>0 && {href: `#collapse${IdMenu}`}
    return (
        <div className={"d-flex justify-content-between p-1"}>
            <div className="d-flex align-items-center menu-nombre-width">
                <input type="checkbox" {...isEstadoDisabledAttr} name={IdMenu} checked={Estado.newState} onChange={handleRolMenuStateDecorator(IdMenu, "Estado")}/>
                <a className="d-flex align-self-stretch align-items-center w-100 ml-1" data-toggle="collapse" {...href}><span className={isMenuDisabled && "disabled"} >{Nombre}</span></a>
            </div>
            <div className="d-flex justify-content-around menu-state-width">
                <div className="d-flex align-items-center"> <input type="checkbox" {...isListDisabledAttr}   checked={List.newState}      onChange={handleRolMenuStateDecorator(IdMenu, "List")} /> </div>
                <div className="d-flex align-items-center"> <input type="checkbox" {...isInsertDisabledAttr} checked={Insert.newState}    onChange={handleRolMenuStateDecorator(IdMenu, "Insert")} /> </div>
                <div className="d-flex align-items-center"> <input type="checkbox" {...isUpdateDisabledAttr} checked={Update.newState}    onChange={handleRolMenuStateDecorator(IdMenu, "Update")} /> </div>
                <div className="d-flex align-items-center"> <input type="checkbox" {...isDeleteDisabledAttr} checked={Delete.newState}    onChange={handleRolMenuStateDecorator(IdMenu, "Delete")} /> </div>
            </div>
            <div className="permisos-width">
                {Permisos.map( ({IdPermiso, Nombre}, index) => {
                    const {newState} = RolPermisosState[IdPermiso]
                    return (
                        <div key={IdPermiso} className={`d-flex justify-content-between ${index==0 ? "" : "border-top"}`} >
                            <span className={isMenuDisabled && "disabled"}>{Nombre}</span>
                            <input type="checkbox" {...isMenuDisabledAttr} className="align-self-center" name={IdMenu} checked={newState} onChange={handleRolPermisoStateDecorator(IdPermiso)} />
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default RolPermisosMenuItem