import React from 'react';
import Moment from 'react-moment';
import '../styles/Empleados.css';
import {Link} from 'react-router-dom'
import PageLoading from "../PageLoading.js";
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from "match-sorter";


class Empleados extends React.Component{

    constructor(){
        super()
        this.state={ 
            buscarEstado:'activo',         
            buscar:"",
            data:{
                empleados:[]
            },
            loading:true,
            error:null
        }
        this.getEmpleados=this.getEmpleados.bind(this)
        this.handleChange=this.handleChange.bind(this)
        this.EstadoChange=this.EstadoChange.bind(this)
    }

    componentDidMount(){
        this.getEmpleados();
        this.intervalo=setInterval(this.getEmpleados,3000)
    }

    componentWillUnmount(){
        clearInterval(this.intervalo)
    }

    getEmpleados = async () =>{
        this.setState({loading:true, error:null})
        try {
            const response = await fetch('/api/empleados');
            const data = await response.json();
            this.setState({
                loading: false,
                data: data
            })
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    handleChange(e){        
        this.setState({
            buscar: e.target.value
        });
    }

    EstadoChange(e){
        
        this.setState({
            buscarEstado: e.target.value      
        });
    }
    render(){

        if (this.state.loading === true && this.state.data === undefined) {
            return (
              <React.Fragment>
                <Header
                  parent_icon={parent_icon_header}
                  child_icon={child_icon_header}
                  parent="Empleados"
                  child="Lista"
                />
                <div className="d-flex justify-content-center">
                  <label>Cargando...</label>
                  <div className="spinner-border text-primary ml-3" role="status">
                    <span className="sr-only">Loading...</span>
                  </div>
                </div>
              </React.Fragment>
            );
        }
      
        //mientras carga
        if (this.state.data.empleados.length===0) {
            return(
                <React.Fragment>
                    <Header
                        parent_icon={parent_icon_header}
                        child_icon={child_icon_header}
                        parent="Empleados"
                        child="Lista"
                    />
                    <div className="p-5">
                        <form className="mb-3">
                            <div className="row form-group col-12">
                                <Link to="/empleados/add/" className="btnsEmpleado btn btn-primary" >
                                <span className="glyphicon glyphicon-plus "></span>Nuevo</Link>
                            </div>
                            <div className="row form-group col-12">
                                <label className=" mr-3">Estado</label>
                                <select className="buscarEstado mr-3" onChange={this.EstadoChange}>
                                <option value="activo">Activos</option>
                                <option value="inactivo">Inactivos</option>
                                <option value="suspendido">Suspendidos</option>
                            </select>
                            </div>
                            
                        </form>
                        <div>
                            <PageLoading />
                        </div>
                    </div>
                </React.Fragment>
            )
        }else{
            const filtrarEmpleados = this.state.data.empleados.filter((empleados) => {
                return empleados.Nombres.concat(empleados.Apellidos).toLowerCase().includes(this.state.buscar.toLowerCase()) && empleados.Estado===this.state.buscarEstado
            })
            
            if(this.state.data.error){
                return `Error: ${this.state.error.message}`;
            }

            //no hay coincidencias con la busqueda
            if (filtrarEmpleados.length === 0) {
                return(
                    <React.Fragment>
                        <Header
                            parent_icon={parent_icon_header}
                            child_icon={child_icon_header}
                            parent="Empleados"
                            child="Lista"
                        />
                        <div className="p-5">
                            <form className="mb-3">
                                <div className="row form-group col-12">
                                    <Link to="/empleados/add/" className="btnsEmpleado btn btn-primary" >
                                    <span className="glyphicon glyphicon-plus "></span>Nuevo</Link>
                                </div>
                                <div className="row form-group col-12">
                                    <label className=" mr-3">Estado</label>
                                    <select className="buscarEstado mr-3" onChange={this.EstadoChange}>
                                    <option value="activo">Activos</option>
                                    <option value="inactivo">Inactivos</option>
                                    <option value="suspendido">Suspendidos</option>
                                </select>
                                </div>
                                
                            </form>
                            <div>
                                <PageLoading />
                            </div>
                        </div>
                    </React.Fragment>
                )
            }
            return(
            <React.Fragment>
                <Header
                    parent_icon={parent_icon_header}
                    child_icon={child_icon_header}
                    parent="Empleados"
                    child="Lista"
                />
                <div className="p-5">
                    <form className="mb-3">
                        <div className="row form-group col-12">
                            <Link to="/empleados/add/" className="btnsEmpleado btn btn-primary" >
                            <span className="glyphicon glyphicon-plus "></span>Nuevo</Link>
                        </div>
                        <div className="row form-group col-12">
                            <label className=" mr-3">Estado</label>
                            <select className="buscarEstado mr-3" onChange={this.EstadoChange}>
                                <option value="activo">Activos</option>
                                <option value="inactivo">Inactivos</option>
                                <option value="suspendido">Suspendidos</option>
                            </select>
                        </div>
                                
                    </form>

                    <div className="row">
                        {/* <div id="table">
                            <table className="table table-hover">
                                <thead className="text-center bg-dark text-white">
                                    <tr>
                                        <th>Nombres y Apellidos</th>
                                        <th>DNI</th>
                                        <th>Teléfono</th>
                                        <th>Celular</th>
                                        <th>Correo</th>
                                        <th>Dirección</th>
                                        <th>Fecha de Ingreso</th>
                                        <th>Estado</th>
                                        <th>Acción</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        filtrarEmpleados.map(emp=>{
                                            return(
                                                <tr key={emp.IdEmpleado}>
                                                    <td>{emp.Nombres} {emp.Apellidos}</td>
                                                    <td>{emp.DNI}</td>
                                                    <td>{emp.Telefono}</td>
                                                    <td>{emp.Celular}</td>
                                                    <td>{emp.Correo}</td>
                                                    <td>{emp.Direccion}</td>
                                                    <td>
                                                    <Moment format="DD/MM/YYYY">{emp.FechaIngreso}</Moment>
                                                    </td>
                                                    <td>{emp.Estado}</td>
                                                    <td>
                                                        <Link to={"/empleados/edit/"+emp.IdEmpleado}
                                                        className="btnsEmpleado btn btn-primary"
                                                        > 
                                                        editar
                                                        </Link>

                                                    </td>
                                                </tr>
                                            )
                                        })
                                    }
                                </tbody>
                            </table>

                        </div> */}
                        <ReactTable
                            data={filtrarEmpleados}
                            filterable
                            defaultFilterMethod={(filter, row) =>
                              String(row[filter.id]) === filter.value
                            }
                            columns={[
                                {
                                    columns:[
                                        {
                                            Header: "Nombres y Apellidos",
                                            id: "Nombres",
                                            // accessor: "Nombre",
                                            headerClassName: "card-header bg-dark text-white",
                                            width:400,
                                            accessor: d => d.Nombres.concat(" ",d.Apellidos),
                                            filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, { keys: ["Nombres"] }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "DNI",
                                            id: "DNI",
                                            headerClassName: "card-header bg-dark text-white",
                                            width:100,
                                            accessor: d => d.DNI,
                                            filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, { keys: ["DNI"] }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Celular",
                                            id: "Celular",
                                            headerClassName: "card-header bg-dark text-white",
                                            width:160,
                                            accessor: d => d.Celular,
                                            filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, { keys: ["Celular"] }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Correo",
                                            id: "Correo",
                                            headerClassName: "card-header bg-dark text-white",
                                            width:300,
                                            accessor: d => d.Correo,
                                            filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, { keys: ["Correo"] }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Fecha de Ingreso",
                                            id: "FechaIngreso",
                                            headerClassName: "card-header bg-dark text-white",
                                            width:100,
                                            Cell: original => {
                                                return (
                                                    <Moment format="DD/MM/YYYY">{original.original.FechaIngreso}</Moment>
                                                )
                                            },
                                            accessor: d => d.FechaIngreso,
                                            filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, { keys: ["FechaIngreso"] }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Acción",
                                            // accessor: "Editar",
                                            headerClassName: "card-header bg-dark text-white",
                                            width:80,
                                            Cell: original => {
                                              return (
                                                <Link
                                                  to={
                                                    "/empleados/edit/" + original.original.IdEmpleado
                                                  }
                                                  className="btnsAlmcen btn btn-primary"
                                                >
                                                  editar
                                                </Link>
                                              );
                                            }
                                        }                    
                                    ]
                                }
                            ]}
                            defaultPageSize={5}
                            //pageSize={10}
                            className="-striped -highlight"
                            // Text de paginación
                            previousText="Anterior"
                            nextText="Siguiente"
                            loadingText="Cargando..."
                            noDataText="No se encontraron registros"
                            pageText="Página"
                            ofText="de"
                            rowsText="filas"
                            pageSizeOptions={[5, 10, 20, 25, 50, 100]}
                        />
                    </div>
                </div>
            </React.Fragment>
            )
        }
    }
}

export default Empleados;