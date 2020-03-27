import React from 'react'
import ReactTable from "react-table";
import { BotonDeletePequeno } from '../Plantillas/Botones';

function MovimientoAlmacenDetalle(props){

    return(
        <ReactTable
                data = {props.data}
                disabled = {false}
                columns ={[
                    // {
                    //     Header:"Código",
                    //     accessor:"Codigo",
                    // },
                    {
                        Header:"Producto",
                        accessor:"NomProducto"
                    },
                    // {
                    //     Header:"Unidad",
                    //     accessor:"NomUnidad",
                    //     Cell: row => <div style={{ textAlign: "center" }}>{row.value}</div>

                    // },
                    {
                        Header:"Precio",
                        accessor:"Precio",
                        Cell: row => <div style={{ textAlign: "right" }}>{row.value}</div>

                    },
                    {
                        Header:"Cantidad",
                        accessor:"Cantidad",
                        Cell: row => <div style={{ textAlign: "right" }}>{row.value}</div>
                    },
                    {
                        Header:"Total",
                        accessor:"Total",
                        Cell: row => <div style={{ textAlign: "right" }}>{row.value}</div>
                    },
                    {
                        Header: "Acciones",
                        accessor: "IdDetalleOC",
                        Cell: (f) => {
                            // debugger
                            return(
                                <div align='center'>
                                        <BotonDeletePequeno
                                            title = "Eliminar"
                                            type = 'button'
                                            // onClick={
                                            //     ()=>props.handleEliminarItem(
                                            //     f.original)
                                            // }
                                        />
                                </div>
                            )                                            
                        },
                    },
                ]}
                
                defaultPageSize={20}
                showPagination={false}
                style={{
                    height: "200px",
                    width: "100%",
                    fontSize: "13px"
                }}
                className="-striped -highlight"
            />
    )
    
}

export default MovimientoAlmacenDetalle