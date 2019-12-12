import React, { useState } from 'react';
import ReactTable from "react-table";
import matchSorter from 'match-sorter';
import "react-table/react-table.css";
import Form from "./Form";
import useRoles from '../../helpers/useRoles';

const Roles = () => {

    const [Rol, setRol] = useState(null);
    const roles = useRoles(null, [Rol]);

    const columns = [
        {
            Header:     "Nombre",
            accessor:   "Nombre",
            filterMethod: (filter, rows) =>
                matchSorter(rows, filter.value, { keys: ["Nombre"] }),
            filterAll: true,
            style: { alignSelf: "center", paddingInline: "20px" }
        },
        {
            Header:     "Empresas",
            accessor:   "Empresas",
            filterMethod: (filter, rows) =>
                matchSorter(rows, filter.value, { keys: [
                    /**
                     * En este callback simplemente devuelvo un array con todas las razones sociales, y match sorter se encarga de buscar en cada uno.
                     * **row.Empresas** tiene el formato [{"IdEmpresa": 1, "RazonSocial": "Empresa1"}, {"IdEmpresa": 9, "RazonSocial": "Empresa2"}]
                     * Suponiendo el array de objetos anterior, el array devuelto deberia ser: ["Empresa1", "Empresa2"]
                     */
                    row => row.Empresas.map(
                        empresa => empresa.RazonSocial
                    )
                ] } ),
            Cell: f=>f.value.map(empresa=>(
                <li key={empresa.IdEmpresa}>{empresa.RazonSocial}</li>
            )),
            filterAll: true,
            style: { alignSelf: "center", paddingInline: "35px" }
        },

        // Columna donde están los botones para editar y eliminar usuario
        {
            Header: "Opciones",
            filterable: false,
            Cell: (f) => {
                return (
                    <div className="d-flex justify-content-center">
                        <button type="button" className="btn btn-outline-primary" onClick={ ()=>setRol(f.original) } >
                            <i className="fas fa-edit"></i>
                        </button>
                        <button type="button" className="btn btn-outline-danger ml-3" onClick={()=>{}} >
                            <i className="fas fa-trash-alt"></i>
                        </button>
                    </div>
                );
            },
            style: { alignSelf: "center"}
        },
    ]

    if (Rol) return <Form {...{setRol, Rol}} />

    return (
        <>
            <div className="p-4">
                <button
                    className="btn btn-outline-primary"
                    onClick={ ()=>setRol({Nombre:"", Empresas:[]}) }
                >
                    Nuevo Rol <i className="fa fa-plus-square"/>
                </button>

                { roles &&
                    <ReactTable
                        data={roles}
                        columns={columns}
                        filterable
                    />
                }
            </div>
        </>
    )
}


export default Roles;