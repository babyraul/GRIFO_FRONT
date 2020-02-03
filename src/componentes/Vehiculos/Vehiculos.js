import React from 'react';

import LinkButton from "../../componentes/LinkButton";
import {Link} from 'react-router-dom';
import PageLoading from '../PageLoading.js';
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from 'match-sorter';

class Vehiculos extends React.Component{

    constructor(){
        super()
        this.state={
            Estado:'activo',
            dataVehiculos: {
                Vehiculos:[]
            },
            loading: true,
            error:null,
        }

    }

    componentDidMount(){
        this.obtenerVehiculos()
    } 

    obtenerVehiculos = async () =>{
        this.setState({loading:true, error:null})
        try {
            const response = await fetch('/api/vehiculos/');
            const data = await response.json();
            this.setState({
                loading: false,
                dataVehiculos: data
            })
            console.log(data)
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }
    EstadoChange = (e) => {
        this.setState({
            Estado: e.target.value
        });
    }


    render(){
        if(this.state.loading === true && this.state.dataVehiculos=== undefined){
            return <PageLoading/>;
        }


        if(this.state.dataVehiculos.Vehiculos.length == 0){
            return (
                <div>
                    <h4>No se encontraron registros...</h4>
                    <Link className="btn btn-primary" to= "/vehiculos/add">Crear Nuevo Vehiculo</Link>
                </div>
            );
        }else{
            const vehiculosFiltrados = this.state.dataVehiculos.Vehiculos.filter((vehiculo) => {
                return vehiculo.Estado.includes(this.state.Estado)
            })
            
            if(this.state.dataVehiculos.error){
                return `Error: ${this.state.error.message}`;
            }
            return(
                <React.Fragment>
                    <div className="container" >
                        <div  className="row justify-content-md-center">
                            <div className="col s8" >
                                <form>
                                    {/* <input id="buscar" type="text" placeholder="Buscar" value={this.state.buscar}
                                    onChange={this.handleChange}/> */}
                                    <div align ="right" className="mr-4 mb-2">
                                        <LinkButton title="Nuevo Vehiculo" className="btn btn-outline-primary ml-1 mr-1" to= "/vehiculos/add"><i className="ml-1 fa fa-plus-square" ></i></LinkButton>
                                        {/* <button title="Guardar PDF" className="btn btn-outline-danger ml-1 mr-1" onClick={this.handleSavePDF}> <i className="fas fa-file-pdf" ></i></button> */}
                                    </div>
                                </form>
                                <br></br>
                                <ReactTable
                                    width='100%'  
                                    data={vehiculosFiltrados}
                                    filterable
                                    defaultFilterMethod={(filter, row) =>
                                        String(row[filter.id]) === filter.value}
                                        columns={[
                                            {
                                            columns: [
                                                    {
                                                    Header: "Placa",
                                                    id:"Placa",
                                                    accessor: "Placa",
                                                    width:'8%',
                                                    headerClassName:'card-header bg-dark text-white',
                                                    accessor: d => d.Placa,
                                                    filterMethod: (filter, rows) =>
                                                        matchSorter(rows, filter.value, { keys: ["Placa"] }),
                                                    filterAll: true
                                                },
                                                {
                                                    Header: "Modelo",
                                                    id:"Modelo",
                                                    accessor: "Modelo",
                                                    width:'25%',
                                                    headerClassName:'card-header bg-dark text-white',
                                                    accessor: d => d.Modelo,
                                                    filterMethod: (filter, rows) =>
                                                        matchSorter(rows, filter.value, { keys: ["Modelo"] }),
                                                    filterAll: true
                                                },
                                                {
                                                    Header: "FechaRevisionTecnica",
                                                    id:"FechaRevisionTecnica",
                                                    accessor: "FechaRevisionTecnica",
                                                    width:'10%',
                                                    headerClassName:'card-header bg-dark text-white',
                                                    accessor: d => d.FechaRevisionTecnica,
                                                    filterMethod: (filter, rows) =>
                                                        matchSorter(rows, filter.value, { keys: ["FechaRevisionTecnica"] }),
                                                    filterAll: true
                                                },
                                                {
                                                    Header: "FechaSOAT",
                                                    id:"FechaSOAT",
                                                    accessor: "FechaSOAT",
                                                    width:'8%',
                                                    headerClassName:'card-header bg-dark text-white',
                                                    accessor: d => d.FechaSOAT,
                                                    filterMethod: (filter, rows) =>
                                                        matchSorter(rows, filter.value, { keys: ["FechaSOAT"] }),
                                                    filterAll: true
                                                },
                                                {
                                                    Header: "EmpresaSOAT",
                                                    id:"EmpresaSOAT",
                                                    accessor: "EmpresaSOAT",
                                                    width:'8%',
                                                    headerClassName:'card-header bg-dark text-white',
                                                    accessor: d => d.EmpresaSOAT,
                                                    filterMethod: (filter, rows) =>
                                                        matchSorter(rows, filter.value, { keys: ["EmpresaSOAT"] }),
                                                    filterAll: true
                                                },
                                                {
                                                    Header: "NumeroSOAT",
                                                    id:"NumeroSOAT",
                                                    accessor: "NumeroSOAT",
                                                    width:150,
                                                    headerClassName:'card-header bg-dark text-white',
                                                    accessor: d => d.NumeroSOAT,
                                                    filterMethod: (filter, rows) =>
                                                        matchSorter(rows, filter.value, { keys: ["NumeroSOAT"] }),
                                                    filterAll: true
                                                },
                                                {
                                                    Header: "Editar",
                                                    filterable: false,
                                                    headerClassName: "card-header bg-dark text-white",
                                                    width: 150,
                                                    Cell: original => {
                                                      return (
                                                          <div align="center">
                                                                <Link
                                                                    to={`/vehiculos/edit/` + original.original.IdVehiculo}
                                                                    className="btn btn-outline-primary"
                                                                    title="Editar"
                                                                >
                                                                    <i className="fa fa-edit" title="Editar"></i>
                                                                </Link>
                                                            </div>
                                                        );
                                                    },
                                                },
                                                                ]
                                                            },
                                                        ]}
                                                        defaultPageSize={5}
                                                        //pageSize={10}
                                                        className="-striped -highlight"
                                                        // Text de paginación
                                                        previousText= 'Anterior'
                                                        nextText= 'Siguiente'
                                                        loadingText= 'Cargando...'
                                                        noDataText= 'No se encontraron registros'
                                                        pageText= 'Página'
                                                        ofText= 'de'
                                                        rowsText= 'filas'                        
                                                        pageSizeOptions= {[5, 10, 20, 25, 50, 100]}
                                                        
                                />
                                <div align ="right" >
                                    <label>Estado de Vehículos</label>
                                        <select onChange={this.EstadoChange} className="btn btn-outline-dark dropdown-toggle m-5" aria-haspopup="true" aria-expanded="false">
                                            <option value="activo">Activos</option>
                                            <option value="inactivo">Inactivos</option>
                                        </select>
                                </div>
                            </div>
                        </div>
                    </div>
                </React.Fragment>
            )
        }
    }

}

export default Vehiculos;