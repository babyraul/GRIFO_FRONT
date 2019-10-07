import React, { useState, useEffect } from 'react';
import ReactTable from "react-table";
import matchSorter from 'match-sorter';
//import "react-table/react-table.css";
import apiFetch from "../helpers/apiFetch"
import Modal from "../componentes/Modal";
import UsuarioForm from "../componentes/UsuarioForm";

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
            // Concatenar "Nombres" y "Apellidos" en un solo campo llamado "Empleado"
            const usuarios = usuariosList.map(  ({IdUsuario, IdEmpleado, IdSucursal, Usuario, Nombres, Apellidos, Sucursal, RazonSocial})  =>  {
                return {IdUsuario, IdEmpleado, IdSucursal, Usuario, Empleado: `${Nombres} ${Apellidos}`, Sucursal: `${RazonSocial} - ${Sucursal}` }
            });
            setUsuarios(usuarios);
        }
        getUsuarios();
    }, []);



    // Configurador de columnas para ReactTable
    const addColumn = (key, NombreMostrar=key) => {
    return {
            Header:     NombreMostrar,
            accessor:   key,
            filterMethod: (filter, rows) =>
                matchSorter(rows, filter.value, { keys: [key] }),
            filterAll: true
        }
    }

    const columns = [
        addColumn("Usuario"),
        addColumn("Empleado"),
        addColumn("Sucursal"),

        // Columna donde están los botones para editar y eliminar usuario
        {
            Header: "Opciones",
            filterable: false,
            Cell: (f) => {
                return (
                    <div align="center">
                        <button type="button" className="btn btn-outline-primary" onClick={ () => setUsuario(f.original) } >
                            <i className="fas fa-edit"></i>
                        </button>
                        <button type="button" className="btn btn-outline-danger ml-3" onClick={()=>{}} >
                            <i className="fas fa-trash-alt"></i>
                        </button>
                    </div>
                );
            }
        },
    ]

    if (usuarios)
        return (
            <>
                <div className="p-4">
                    <button
                        className="btn btn-outline-primary"
                        onClick={ () => setUsuario({}) }
                    >
                        Nuevo usuario <i className="fa fa-plus-square"/>
                    </button>
                    <ReactTable
                        data={usuarios}
                        columns={columns}
                        filterable
                    />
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

    return null;
}


export default Usuarios;