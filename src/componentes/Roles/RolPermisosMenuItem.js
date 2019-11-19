import React from 'react';

const RolPermisosMenuItem = ({RolPermisosMenu, RolMenusStates, RolPermisosState, setRolMenusStates, setRolPermisosState}) => {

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
    const href = children.length>0 && {href: `#collapse${IdMenu}`}
    return (
        <div className="d-flex justify-content-between border-bottom p-1">
            <div className="d-flex align-items-center menu-nombre-width">
                <input type="checkbox" name={IdMenu} checked={Estado.newState} onChange={handleRolMenuStateDecorator(IdMenu, "Estado")}/>
                <a className="d-flex align-self-stretch align-items-center w-100 ml-1" data-toggle="collapse" {...href}><span>{Nombre}</span></a>
            </div>
            <div className="ml-4 permisos-width">
                {Permisos.map( ({IdPermiso, Nombre}, index) => {
                    const {newState} = RolPermisosState[IdPermiso]
                    return (
                        <div key={IdPermiso} className={`d-flex justify-content-between ml-2 ${index==0 ? "" : "border-top"}`} >
                            <span>{Nombre}</span>
                            <input className="align-self-center" type="checkbox" name={IdMenu} checked={newState} onChange={handleRolPermisoStateDecorator(IdPermiso)} />
                        </div>
                    )
                })}
            </div>
            <div className="d-flex justify-content-around menu-state-width">
                <div className="d-flex align-items-center"> <input type="checkbox" name={IdMenu} checked={List.newState} 	onChange={handleRolMenuStateDecorator(IdMenu, "List")} /> </div>
                <div className="d-flex align-items-center"> <input type="checkbox" name={IdMenu} checked={Insert.newState} 	onChange={handleRolMenuStateDecorator(IdMenu, "Insert")} /> </div>
                <div className="d-flex align-items-center"> <input type="checkbox" name={IdMenu} checked={Update.newState} 	onChange={handleRolMenuStateDecorator(IdMenu, "Update")} /> </div>
                <div className="d-flex align-items-center"> <input type="checkbox" name={IdMenu} checked={Delete.newState} 	onChange={handleRolMenuStateDecorator(IdMenu, "Delete")} /> </div>
            </div>
        </div>
    )
}

export default RolPermisosMenuItem