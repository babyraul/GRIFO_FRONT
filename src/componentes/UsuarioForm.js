import React, { useState, useEffect } from 'react';
import SelectSearch from "react-select-search";
import "../pages/styles/SelectSearch.css";
import apiFetch from "../helpers/apiFetch"
import Notify from "./Notify"

const UsuarioForm = ({ Usuario, closeModal }) => {

	const [usuario, setUsuario] = 					useState( Usuario.Usuario || "");
	const [password, setPassword] = 				useState( Usuario.password || "");
	const [passwordConfirm, setPasswordConfirm] = 	useState( Usuario.passwordConfirm || "");
	const [IdSucursal, setIdSucursal] = 			useState( Usuario.IdSucursal || null);
	const [IdEmpleado, setIdEmpleado] = 			useState( Usuario.IdEmpleado || null);

	const [sucursales, setSucursales] = useState(null);
	const [empleados, setEmpleados] = useState(null);


	/**********************************************
	 * Obtener sucursales al montar el componente *
	 **********************************************/
	useEffect( () => {
		const getSucursales = async () => {
			//const {sucursales} = apiFetch("/api/sucursales")
			const respuesta = await fetch("/api/sucursales");
			const {sucursales} = await respuesta.json()
			const sucursalesList = sucursales.map( sucursal => {
				return {
					name: `${sucursal.RazonSocial} ${sucursal.Nombre}`,
					value: sucursal.IdSucursal,
					IdSucursal: sucursal.IdSucursal,
					IdEmpresa: sucursal.IdEmpresa
				}
			})
			setSucursales(sucursalesList)
		}
		getSucursales();
	}, [])


	/************************************************************
	 * Obtener empleados cuando esté seleccionada una surcursal *
	 ************************************************************/
	useEffect( () => {
		if ( sucursales === null || IdSucursal === null )
			return;
		const getEmpleados = async () => {
			const sucursal = sucursales.find( sucursal => sucursal.IdSucursal === IdSucursal);
			const {IdEmpresa} = sucursal;
			const {data_tables, error} = await apiFetch("/api/master/empleados", [], {
				method: "POST",
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({IdEmpresa})
			});
			if (error)
				return;
			const [empleadosList] = data_tables;
			const empleados = empleadosList.map( empleado => {
				return {
					name: `${empleado.Nombres} ${empleado.Apellidos}`,
					value: empleado.IdEmpleado
				}
			})
			setEmpleados(empleados)
		}
		getEmpleados();
	}, [sucursales, IdSucursal])


	const handleSubmit = async e => {
		e.preventDefault();
		if (password !== passwordConfirm)
			return Notify("Contraseñas no concuerdan", "error", 1500 )

		const postUrl = Usuario.IdUsuario
						? `/api/usuarios/${Usuario.IdUsuario}`	// Editar usuario
						: "/api/usuarios"						// Nuevo usuario
		const estado = Usuario.IdUsuario
						? "_estado_usuario_update"
						: "_estado_usuario_insert"
		const data = {usuario, password, IdSucursal, IdEmpleado};
		const {error} = await apiFetch(postUrl, [estado], {
			method: "POST",
            headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(data)
		})
		if (error)
			return
		Notify("Usuario ingresado exitosamente")
		closeModal()
	}

	return (
		<>
			<form action="/api/usuarios" method="POST" className="" onSubmit={handleSubmit}>
                <div className="form-group"> <input value={usuario} 		onChange={ e=>setUsuario(e.target.value) } 			name="username"			type="text" 	placeholder="Usuario" autoComplete="username" autoFocus/> </div>
                <div className="form-group"> <input value={password} 		onChange={ e=>setPassword(e.target.value) } 		name="password" 		type="password"	placeholder="Contraseña"			autoComplete="new-password" /> </div>
                <div className="form-group"> <input value={passwordConfirm} onChange={ e=>setPasswordConfirm(e.target.value) }	name="passwordConfirm"	type="password"	placeholder="Confirmar contraseña" 	autoComplete="new-password"/> </div>

				{ sucursales && <SelectSearch value={IdSucursal} onChange={ e=>setIdSucursal(e.value) } options={sucursales} name="IdSucursal" placeholder="Sucursal" />}
				{ empleados  && <SelectSearch value={IdEmpleado} onChange={ e=>setIdEmpleado(e.value) } options={empleados}  name="IdEmpleado" placeholder="Empleado" />}
                <input className="mt-3 w-100 btn btn-primary" type="submit" value={Usuario.IdUsuario ? "Actualizar" : "Agregar"}/>
			</form>
		</>
	);
}

export default UsuarioForm;