import React, { useState, useEffect } from 'react';
import SelectSearch from "react-select-search";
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

		const data = {usuario, password, IdSucursal, IdEmpleado};
		const {error} = await apiFetch("/api/usuarios", ["_estado_usuario_insert"], {
			method: "POST",
            headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(data)
		})
		if (error)
			return
		Notify("Usuario ingresado exitosamente")
		closeModal()
	}

	if (!Usuario)
		Usuario = {
		}

	return (
		<>
			<form action="/api/usuarios" method="POST" className="" onSubmit={handleSubmit}>
                <div className="form-group"> <input value={usuario} 		onChange={ e=>setUsuario(e.target.value) } 			name="username"			type="text" 	placeholder="Usuario" autoFocus/> </div>
                <div className="form-group"> <input value={password} 		onChange={ e=>setPassword(e.target.value) } 		name="password" 		type="password"	placeholder="Contraseña"/> </div>
                <div className="form-group"> <input value={passwordConfirm} onChange={ e=>setPasswordConfirm(e.target.value) }	name="passwordConfirm"	type="password"	placeholder="Confirmar contraseña"/> </div>

				{ sucursales && <SelectSearch value={IdSucursal} onChange={ e=>{setIdSucursal(e.value)} } options={sucursales} name="IdSucursal" placeholder="Sucursal" />}
				{ empleados &&  <SelectSearch value={IdEmpleado} onChange={ e=>{setIdEmpleado(e.value)} } options={empleados}  name="IdEmpleado" placeholder="Empleado" />}
                <input className="mt-3 w-100 btn btn-primary" type="submit" value="Agregar Usuario"/>
			</form>
		</>
	);
}

export default UsuarioForm;