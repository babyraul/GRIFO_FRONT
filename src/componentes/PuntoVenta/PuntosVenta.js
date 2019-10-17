import React from 'react'
// import Modal from './ClienteModal'
import ReactTable from "react-table";


class PuntosVenta extends React.Component{
    constructor(){
        super()
        this.state={
            itemPuntoVenta:{
                IdPuntoVenta:null,
                Nombre:'',
            },
        }
    }
    
    handleOpenModal = (e) => {
        // console.log("Nombre Cliente: ",e.target.value);
        this.setState({
            itemPuntoVenta:{
                ... this.state.itemPuntoVenta,
                IdPuntoVenta: e.target.id,
                Nombre: e.target.value,
            }
        });
        this.props.itemPV=this.state.itemPuntoVenta;
    }

    render(){
    
        return(
            <div>
                {/* <div align="right">
                    <button 
                        className="btn btn-outline-primary fas fa-file mt-3 mb-1 mr-3"
                        title="Nuevo" 
                    />
                </div> */}
                <ReactTable
                    data= {this.props.dataPuntosVenta}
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
                                    accessor:"Nombre",
                                    width:590,
                                },
                                {
                                    Header:"MAC",
                                    accessor:"MAC",
                                    width:200,
                                },
                                {
                                    Header:"Función",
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
                    
                />
            </div>

        )
    }
}
export default PuntosVenta;