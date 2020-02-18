import React from 'react'
import SelectSearch from "react-select-search";
import "../../pages/styles/SelectSearch.css";
import ReactTable from "react-table";


function ListItems(props) {

    return(
        <div>
            {/* <ReactTable
                    data= {this.props.dataListaItems}
                    columns={[
                        {
                            // Header: "Lista Puntos de Venta",
                            columns:[
                                {
                                    Header:"Código",
                                    accessor:"codigo",
                                    width:50,
                                },
                                {
                                    Header:"Nombre",
                                    accessor:"nombre",
                                    width:590,
                                },
                                {
                                    Header:"Precio Costo",
                                    accessor:"Precio",
                                    width:200,
                                },
                                {
                                    Header:"UN",
                                    accessor:"Funcion",
                                    width:100,
                                },
                                {
                                    Header:"Estado",
                                    accessor:"Estado",
                                    width:100,
                                },
                                {
                                    Header:"Opc",
                                    accessor:"Nro",
                                    width:70,
                                    Cell: (f) => {
                                                        
                                        return (
                                            <div align="center" >
                                                <div>
                                                    <button 
                                                        id={f.value} 
                                                        className="btn btn-outline-primary fas fa-edit mr-1"
                                                        title="Editar"
                                                        value={f.original.Nombre} 
                                                        onClick={this.handleOpenModal} 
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
                    
                /> */}
        </div>
    )
}

export default ListItems;