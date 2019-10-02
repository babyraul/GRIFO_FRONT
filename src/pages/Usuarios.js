import React, { useState, useEffect } from 'react';
import ReactTable from "react-table";
import matchSorter from 'match-sorter';
//import "react-table/react-table.css";
import apiFetch from "../helpers/apiFetch"
import Modal from "../componentes/Modal";
import UsuarioForm from "../componentes/UsuarioForm";

const Usuarios = () => {

    const [usuarios, setUsuarios] = useState(null);
    const [modalIsOpen, setModalIsOpen] = useState(false);

    useEffect( () => {
        const getUsuarios = async () => {
            const {data_tables, error} = await apiFetch("/api/usuarios", ["_estado_usuarios_list"]);

            if (error) return;

            const [usuariosList] = data_tables;

            // Concatenar "Nombres" y "Apellidos" en un solo campo llamado "Empleado"
            const usuarios = usuariosList.map(  ({Usuario, Nombres, Apellidos, Sucursal, RazonSocial})  =>  { return {Usuario, Empleado: `${Nombres} ${Apellidos}`, Sucursal: `${RazonSocial} - ${Sucursal}` } } )
            setUsuarios(usuarios);
        }
        getUsuarios();
    }, []);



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
    ]

    if (usuarios)
        return (
            <>
                <div className="p-4">
                    <button
                        className="btn btn-outline-primary"
                        onClick={ () => setModalIsOpen(true) }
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
                    isOpen={modalIsOpen}
                    onClose={() => setModalIsOpen(false)}
                >
                    <UsuarioForm setModalIsOpen={setModalIsOpen} Usuario={{}}/>
                </Modal>
            </>
        )

    return null;
}


export default Usuarios;