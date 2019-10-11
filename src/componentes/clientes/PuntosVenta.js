import React from 'react'
// import Modal from './ClienteModal'
import ReactTable from "react-table";
// const Datos =[
//     {
//         Nro: '1',
//         Nombre: 'Punto de Venta 01'
//     },
//     {
//         Nro: '2',
//         Nombre: 'Punto de Venta 02'
//     },
//     {
//         Nro: '3',
//         Nombre: 'Punto de Venta 03'
//     },
//     {
//         Nro: '4',
//         Nombre: 'Punto de Venta 04'
//     },
//     {
//         Nro: '5',
//         Nombre: 'Punto de Venta 05'
//     },
//     {
//         Nro: '6',
//         Nombre: 'Punto de Venta 06'
//     },
// ]

function PuntosVenta(props){
    return(
        <div>
            <div align="right">
                <button 
                    className="btn btn-outline-primary fas fa-file mt-3 mb-1 mr-3"
                    title="Nuevo" 
                />
            </div>
            <ReactTable
                data= {props.dataPuntosVenta}
                columns={[
                    {
                        // Header: "Lista Puntos de Venta",
                        columns:[
                            {
                                Header:"Id",
                                accessor:"IdPuntoVenta",
                                width:50,
                            },
                            {
                                Header:"Nombre",
                                accessor:"Nombre"
                            },
                            {
                                Header:"MAC",
                                accessor:"MAC"
                            },
                            {
                                Header:"Estado",
                                accessor:"Estado"
                            },
                            {
                                Header:"Opc",
                                accessor:"Nro",
                                width:70,
                                Cell: () => {
                                                    
                                    return (
                                        <div align="center" >
                                            <div>
                                                <button 
                                                    className="btn btn-outline-primary fas fa-edit mr-1"
                                                    title="Editar"
                                                />
                                            </div>
                                        </div>
                                    );
                                },
                            }
                        ]
                    }
                ]}
                defaultPageSize={5}
                //pageSize={10}
                className="-striped -highlight"
                // Text de paginación
                previousText= '<<'
                nextText= '>>'
                loadingText= 'Cargando...'
                noDataText= 'No se encontraron registros'
                pageText= 'Pág.'
                ofText= 'de'
                rowsText= 'filas'    
                width='100%'                    
                pageSizeOptions= {[5, 10, 20, 25, 50, 100]}
                
            />
        </div>

    )
}
export default PuntosVenta