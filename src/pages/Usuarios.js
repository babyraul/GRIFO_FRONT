import React, { useState, useEffect } from 'react';
import ReactTable from "react-table";
import matchSorter from 'match-sorter';
import "react-table/react-table.css";
import apiFetch from "../helpers/apiFetch"
import Modal from "../componentes/Modal";
import UsuarioForm from "../componentes/UsuarioForm";
import Notify from '../componentes/Notify';

const Usuarios = () => {

    const [usuarios, setUsuarios] = useState(null);
    // usuario que se va a mostrar en el formulario en el modal. Si está null el modal se mantendrá cerrado, de lo contrario abre
    const [usuario, setUsuario] = useState(null);

    // Obtener usuarios cuando se cargue el componente
    useEffect( () => {
        const getUsuarios = async () => {
            const {data_tables, error} = await apiFetch("/api/usuarios", ["_estado_usuarios_list"]);
            if (error)
                return;
            const [usuariosList] = data_tables;
            // Concatenar "Nombres" con "Apellidos" y "RazonSocial" con "Sucursal"
            const usuarios = usuariosList.map(  ({
                IdUsuario,
                IdEmpleado,
                IdSucursal,
                Usuario,
                Estado,
                Roles,
                Nombres,
                Apellidos,
                Sucursal,
                RazonSocial
            })  =>  {
                return {
                    IdUsuario,
                    IdEmpleado,
                    IdSucursal,
                    Usuario,
                    Estado,
                    Roles: [...new Set(JSON.parse(Roles))],
                    Empleado: `${Nombres} ${Apellidos}`,
                    Sucursal: `${RazonSocial} - ${Sucursal}`
                }
            });
            setUsuarios(usuarios);
        }
        getUsuarios();
    }, [usuario]);

    const desactivarUsuario = async IdUsuario => {
        if (!IdUsuario)
            return Notify(`Error, id es '${IdUsuario}'`);
		const url = `/api/usuarios/${IdUsuario}`;
		const data = {Estado: "inactivo"};
		const {error} = await apiFetch(url, ["_estado_usuario_update"], {
			method: "POST",
            headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(data)
		})
		if (error)
			return
		Notify("Usuario inhabilitado exitosamente");
    }

    // Configurador de columnas para ReactTable
    const addColumn = (key, NombreMostrar=key) => {
        return {
            Header:     NombreMostrar,
            accessor:   key,
            filterMethod: (filter, rows) =>
                matchSorter(rows, filter.value, { keys: [key] }),
            filterAll: true,
            style: { "align-self": "center", "padding-inline": "20px" }
        }
    }

    const columns = [
        addColumn("Usuario"),
        addColumn("Empleado"),
        addColumn("Sucursal"),
        addColumn("Estado"),

        // Columna donde están los botones para editar y eliminar usuario
        {
            Header: "Opciones",
            filterable: false,
            Cell: (f) => {
                const usuario = f.original
                return (
                    <div align="center">
                        <button type="button" className="btn btn-outline-primary" onClick={ ()=>setUsuario(usuario) } >
                            <i className="fas fa-edit"></i>
                        </button>
                        <button type="button" className="btn btn-outline-danger ml-3" onClick={ ()=>desactivarUsuario(usuario.IdUsuario) } >
                            <i className="fas fa-trash-alt"></i>
                        </button>
                    </div>
                );
            }
        },
    ]

    return (
        <>
            <div className="p-4">
                <button
                    className="btn btn-outline-primary"
                    onClick={ ()=>setUsuario({Roles:[]}) }
                >
                    Nuevo usuario <i className="fa fa-plus-square"/>
                </button>

                { usuarios &&
                    <ReactTable
                        data={usuarios}
                        columns={columns}
                        filterable
                    />
                }
            </div>

            <Modal
                isOpen={ usuario!==null }
                onClose={ ()=>setUsuario(null) }
            >
                <UsuarioForm
                    closeModal={ ()=>setUsuario(null) }
                    Usuario={ usuario }
                />
            </Modal>
        </>
    )
}


export default Usuarios;