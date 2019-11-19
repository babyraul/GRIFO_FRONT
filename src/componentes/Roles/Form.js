import React, { useState, useEffect } from 'react';
import "./Form.css"
import "../../pages/styles/SelectSearch.css";
import apiFetch from "../../helpers/apiFetch"
import convertMenuListToMenuTree from '../../helpers/convertMenuListToMenuTree';
import Notify from '../Notify';
import RolPermisosMenuItem from './RolPermisosMenuItem';



const getRolPermisos = async (Rol, setMenu, setPermisos, setTree) => {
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
		const {IdMenu, Estado, Permisos, Insert, Update, List, Delete} = rolPermisosMenu;

		Permisos.forEach( ({IdPermiso, Estado}) => {
			PermisosState[IdPermiso] = { state: !!Estado, newState: !!Estado }
		})

		MenusState[IdMenu] = {
			Estado:	{state: !!Estado, newState: !!Estado},
			Insert:	{state: !!Insert, newState: !!Insert},
			Update:	{state: !!Update, newState: !!Update},
			List:	{state: !!List  , newState: !!List  },
			Delete:	{state: !!Delete, newState: !!Delete},
		}
	})

	setMenu( MenusState );
	setPermisos( PermisosState );
	setTree( convertMenuListToMenuTree(rolPermisosMenusList) );
}



const Form = ({ Rol, Regresar }) => {
	const [RolMenusStates, setRolMenusStates] = 			useState(null);
	const [RolPermisosState, setRolPermisosState] = 		useState(null);
	const [RolPermisosMenusTree, setRolPermisosMenusTree] = useState(null);


	/****************************************************
	 * Obtener rolPermisosMenus al montar el componente *
	 ****************************************************/
	useEffect( () => {
		getRolPermisos(Rol, setRolMenusStates, setRolPermisosState, setRolPermisosMenusTree);
	}, [Rol])

		/**
		 * Se va a iterar sobre los keys y values de los objetos `RolMenusStates` y `RolPermisosState`
		 * Se ignorarán aquellos cuyos estados no han cambiado
		 * Y los que han cambiado se asignarán a las listas pertinentes
		 *
		 * El formato de `RolMenusStates` es:
		 * ```
		 * { [Idmenu]: { atributo1: estado1, ... }, ... }
		 * // Ej:
		 * {
		 *   1: {
		 *        Estado: {state: true, newState: true},
		 *        Insert: {state: false, newState: false},
		 *        Update: {state: false, newState: true},
		 *        List: {state: true, newState: false},
		 *        Delete: {state: true, newState: true},
		 *      },
		 *   2: ...
		 * }
		 * ```
		 *
		 * El formato de `RolPermisosState` es:
		 * ```
		 * { [Idmenu]: estado, ... }
		 * // Ej:
		 * {
		 *   1: {state: true, newState: true},
		 *   2: {state: false, newState: false},
		 *   3: {state: false, newState: true},
		 *   4: {state: true, newState: false},
		 * }
		 * ```
		 */
	const handleSaveChanges = async () => {
		const RolMenus = []
		const RolPermisos = {
			addList: [],
			removeList: [],
		}
		Object.entries(RolMenusStates).forEach( ([IdMenu, states]) => {
			let isChange = false
			const newStates = {}
			Object.entries(states).forEach( ([atributo, {state, newState}]) => {
				if (state !== newState) isChange = true;
				newStates[atributo] = newState
			})
			if (!isChange) return;		// No hay cambios, nada que hacer con este menú.
			RolMenus.push([Number(IdMenu), newStates.Estado, newStates.Insert, newStates.List, newStates.Update, newStates.Delete])
		})

		Object.entries(RolPermisosState).forEach( ([IdPermiso, {state, newState}]) => {
			if (state === newState) return	// No hay cambios, nada que hacer con este permiso.

			(newState===true)
				? RolPermisos.addList.push(Number(IdPermiso))
				: RolPermisos.removeList.push(Number(IdPermiso))
		})

		const estadosChequear = []
		if (RolMenus.length > 0)                estadosChequear.push("_estado_rolMenus_update")
		if (RolPermisos.addList.length > 0)     estadosChequear.push("_estado_rolPermisos_insert")
		if (RolPermisos.removeList.length > 0)  estadosChequear.push("_estado_rolPermisos_delete")

		// Salir si no hay cambios que enviar
		if (estadosChequear.length === 0)
			return Notify("No hubo cambios", "warning", 1500);
		/**
		 * Una vez identificados y clasificados los cambios, se procede a enviarlos a la API
		 */
		const data = {RolPermisos, RolMenus}
		const {error} = await apiFetch(`/api/roles/${Rol.IdRol}`, estadosChequear, {
			method: "POST",
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(data)
		})
		getRolPermisos(Rol, setRolMenusStates, setRolPermisosState, setRolPermisosMenusTree);
		if (!error)
			Notify("Cambios guardados exitosamente");

	}

	/**
	 * Esta función simplifica la estructura de `states`, manteniendo solamente el valor de `newState`, deshechando `state` por completo.
	 *
	 * Especificamente recibe un objeto con el formato:
	 * ```
	 * {
	 *   Estado: {state: true, newState: false},
	 *   Insert: {state: false, newState: true},
	 * }
	 * ```
	 * Y  devuelve un objeto con el formato:
	 * ```
	 * {
	 *   Estado: false,
	 *   Insert: true,
	 * }
	 * ```
	 * @param {Object} states
	 */
	const getNewStatesObj = states => {
		const newStates = {}
		Object.entries(states).forEach( ([stateName, stateValue]) => {
			newStates[stateName] = stateValue.newState
		})
		return newStates
	}

	/**
	 * Esta funcion devuelve cuales checkbox del actual menú deben estar deshabilitados
	 * Cuando digo **deshabilidatos** me refiero a cuales checkbox deben ponerseles el *keyword* `disabled`. Ej: `<input type="checkbox" disabled ... />`
	 * @param {Object} statesToDisable - Objeto que devuelve función `getStatesToDisableInChildren` (excepto en la primera iteracion de la funcion recursiva `renderMenuEmpresas`), e indica cuales checkbox deben deshabilitarse. Este objeto se calcula en la iteracion anterior de `renderMenuEmpresas` (el padre), excepto en el caso ya mencionado
	 * @param {Object} isMenuDisabled - Si el menú actual esta **deshabilitado** (proviene del estado actual del menú `!Estado.newState`)
	 */
	const getDisabledStates = (statesToDisable, isMenuDisabled) => {
		return {
			Estado:	(statesToDisable.Estado),
			Insert:	(statesToDisable.Insert	|| isMenuDisabled),
			Update:	(statesToDisable.Update	|| isMenuDisabled),
			List:	(statesToDisable.List	|| isMenuDisabled),
			Delete:	(statesToDisable.Delete	|| isMenuDisabled),
		}
	}

	/**
	 * Esta función recibe los estados y los estados-a-deshabilitar del menú actual y calcula cuales checkbox de los hijos se deben deshabilitar
	 *
	 * @param {Object} states - Objeto que devuelve función `getNewStatesObj`. Son los estados actuales de los valores del atributo `newState` de un Menú especifico dentro de `RolMenusStates`
	 * @param {Object} disabledStates Objeto devuelto
	 */
	const getStatesToDisableInChildren = (states, disabledStates) => {
		return {
			Estado:	(!states.Estado	|| disabledStates.Estado),
			Insert:	(!states.Insert	|| disabledStates.Insert),
			Update:	(!states.Update	|| disabledStates.Update),
			List:	(!states.List	|| disabledStates.List),
			Delete:	(!states.Delete	|| disabledStates.Delete),
		}
	}

	/**
	 * `false`: enabled / habilitado
	 * `true`: disabled / deshabilitado
	 */
	const initialStates = {
		Estado: false,
		Insert: false,
		Update: false,
		List: false,
		Delete: false,
	}
	const renderMenuEmpresas = (RolPermisosMenusSubTree, statesToDisable=initialStates) => (
		<ul className="pl-4 m-0">
			{RolPermisosMenusSubTree.map(RolPermisosMenu => {
				const {IdMenu, children} = RolPermisosMenu;
				const states = getNewStatesObj(RolMenusStates[IdMenu]);
				const isMenuDisabled = !states.Estado;
				const disabledStates = getDisabledStates(statesToDisable, isMenuDisabled);
				const statesToDisableInChildren = getStatesToDisableInChildren(states, disabledStates)
				return (
				<div className="ml-3 border-top" key={IdMenu}>
					<RolPermisosMenuItem {...{
						RolPermisosMenu,
						RolMenusStates,
						RolPermisosState,
						setRolMenusStates,
						setRolPermisosState,
						disabledStates,
					}} />
					<div id={`collapse${IdMenu}`} className="collapse show" style={{transition: "all 0.2s ease-in-out 0s"}}>
						{ renderMenuEmpresas(children, statesToDisableInChildren) }
					</div>
				</div>
				)
			})}
		</ul>
	)

	return (
		<div id="rolesForm" className="d-flex justify-content-center">
			<div className="pt-2" style={{
											width: "1000px",
											height: "calc(100vh - 76px)",
											display: "flex",
											flexDirection: "column"
										}}>
				{ (RolPermisosMenusTree && setRolMenusStates && setRolPermisosState)

					? <>
						<div>
							<input className="btn btn-danger" type="button" value="Regresar" onClick={Regresar}/>
							<input className="btn btn-primary float-right" type="button" value="Guardar cambios" onClick={handleSaveChanges}/>
						</div>
						<div className="d-flex justify-content-between mr-3">
							<div className="d-flex menu-nombre-width">
								<span className="w-100 text-center">Menu</span>
							</div>
							<div className="text-center d-flex justify-content-around menu-state-width">
								<div className="w-25 text-center">	Ver 		</div>
								<div className="w-25 text-center">	Insertar	</div>
								<div className="w-25 text-center">	Editar 		</div>
								<div className="w-25 text-center">	Eliminar	</div>
							</div>
							<div className="text-center permisos-width">
								Permisos
							</div>
						</div>
						<div id="rolMenusPermisos" className="border" style={{overflow: "auto"}}>
							{ renderMenuEmpresas(RolPermisosMenusTree) }
						</div>
					</>

					: <input className="btn btn-danger" type="button" value="Regresar" onClick={Regresar}/>
				}
			</div>
		</div>
	);

}

export default Form;