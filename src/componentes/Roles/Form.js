import React, { useState, useEffect } from 'react';
import "../../pages/styles/SelectSearch.css";
import apiFetch from "../../helpers/apiFetch"
import convertMenuListToMenuTree from '../../helpers/convertMenuListToMenuTree';

const Form = ({ Rol, Regresar }) => {
	const [RolMenusStates, setRolMenusStates] = 			useState(null);
	const [RolPermisosState, setRolPermisosState] = 		useState(null);
	const [RolPermisosMenusTree, setRolPermisosMenusTree] = useState(null);


	/****************************************************
	 * Obtener rolPermisosMenus al montar el componente *
	 ****************************************************/
	useEffect( () => {
		const getRolPermisos = async () => {
			const {data_tables, error} = await apiFetch(`/api/roles/${Rol.IdRol}`);
			if (error) return;
			const [rolPermisosMenus] = data_tables

			// `Empresas` y `Permisos` hay que parsearlos.
			const rolPermisosMenusList = rolPermisosMenus.map( rolPermisosMenu => {
				rolPermisosMenu.Empresas = JSON.parse(rolPermisosMenu.Empresas);
				rolPermisosMenu.Permisos = JSON.parse(rolPermisosMenu.Permisos);
				return rolPermisosMenu;
			})

			// Construyendo los objetos donde se guardarán los estados de los checkboxes
			const MenusState = {};
			const PermisosState = {};
			rolPermisosMenusList.forEach( rolPermisosMenu => {
				const {IdMenu, EstadoRolMenu, Permisos, Insert, Update, List, Delete} = rolPermisosMenu;

				Permisos.forEach( ({IdPermiso, Estado}) => {
					PermisosState[IdPermiso] = { state: Estado, newState: Estado }
				})

				MenusState[IdMenu] = {
					EstadoRolMenu:	{state: EstadoRolMenu, newState: EstadoRolMenu},
					Insert:	{state: Insert	, newState: Insert},
					Update:	{state: Update	, newState: Update},
					List:	{state: List	, newState: List},
					Delete:	{state: Delete	, newState: Delete},
				}
			})

			setRolMenusStates( MenusState );
			setRolPermisosState( PermisosState );
			setRolPermisosMenusTree( convertMenuListToMenuTree(rolPermisosMenusList) );
		}

		getRolPermisos();
	}, [Rol])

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

	const handleSaveChanges = async () => {
	}

	const renderMenuEmpresas = RolPermisosMenusTree => (
		<ul className="pl-4">
			{RolPermisosMenusTree.map(RolPermisosMenu => {
				const {IdMenu, Nombre, Permisos, children} = RolPermisosMenu;
				const {EstadoRolMenu, Insert, Update, List, Delete} = RolMenusStates[IdMenu];
				const menuItem = (
					<div className="d-flex justify-content-between p-2 border-bottom">
						<div className="d-flex align-self-stretch w-100">
							<input className="align-self-center" type="checkbox" name={IdMenu} checked={EstadoRolMenu.newState} onChange={handleRolMenuStateDecorator(IdMenu, "EstadoRolMenu")}
							/> <a className="d-flex align-self-stretch align-items-center w-100 ml-1" data-toggle="collapse" href={`#collapse${IdMenu}`}><span>{Nombre}</span></a>
						</div>
						<div>
							<div className="d-flex justify-content-between"> Ver 		<input className="ml-1 align-self-center" type="checkbox" name={IdMenu} checked={List.newState} 	onChange={handleRolMenuStateDecorator(IdMenu, "List")} /> </div>
							<div className="d-flex justify-content-between"> Insertar 	<input className="ml-1 align-self-center" type="checkbox" name={IdMenu} checked={Insert.newState} 	onChange={handleRolMenuStateDecorator(IdMenu, "Insert")} /> </div>
							<div className="d-flex justify-content-between"> Modificar 	<input className="ml-1 align-self-center" type="checkbox" name={IdMenu} checked={Update.newState} 	onChange={handleRolMenuStateDecorator(IdMenu, "Update")} /> </div>
							<div className="d-flex justify-content-between"> Eliminar 	<input className="ml-1 align-self-center" type="checkbox" name={IdMenu} checked={Delete.newState} 	onChange={handleRolMenuStateDecorator(IdMenu, "Delete")} /> </div>

							{Permisos.map( ({IdPermiso, Nombre}) => {
								const {Estado} = RolPermisosState[IdPermiso]
								return (
									<div key={IdPermiso} className="d-flex justify-content-between border-top" >
										<span>{Nombre}</span>
										<input className="align-self-center" type="checkbox" name={IdMenu} checked={Estado} onChange={handleRolPermisoStateDecorator(IdPermiso)} />
									</div>
								)
							})}
						</div>
					</div>
				)
				return (
				<div className="ml-3" key={IdMenu}>
					{ menuItem }
					<div id={`collapse${IdMenu}`} className="collapse">
						{ renderMenuEmpresas(children) }
					</div>
				</div>
				)
			})}
		</ul>
	)

	return (
		<div className="d-flex justify-content-center">
			<div className="mh-5 mt-3" style={{width: "500px"}}>
				<input className="btn btn-danger" type="button" value="Regresar" onClick={Regresar}/>
				{ RolPermisosMenusTree && setRolMenusStates && setRolPermisosState &&
					<>
						<input className="btn btn-primary float-right" type="button" value="Guardar cambios" onClick={handleSaveChanges}/>
						{ renderMenuEmpresas(RolPermisosMenusTree) }
					</>
				}
			</div>
		</div>
	);

}

export default Form;