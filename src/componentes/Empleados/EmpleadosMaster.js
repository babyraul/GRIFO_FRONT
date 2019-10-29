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

class EmpleadosMaster extends React.Component{
    constructor(){
        super()
        this.state={ 
            buscarEstado:'activo',         
            buscar:"",
            data:{
                empleados:[]
            },
            buscarEmpresa: "",
            dataEmpresas: [],
            loading:true,
            error:null
        }
        this.getEmpleados=this.getEmpleados.bind(this)
        this.handleChange=this.handleChange.bind(this)
        this.EstadoChange=this.EstadoChange.bind(this)
    }

    componentDidMount(){
        this.getEmpleados();
        this.getEmpresas();
        this.intervalo=setInterval(this.getEmpleados,3000)
    }

    componentWillUnmount(){
        clearInterval(this.intervalo)
    }

    getEmpleados = async () =>{
        this.setState({loading:true, error:null})
        try {
            const response = await fetch('/api/empleados/master');
            const data = await response.json();
            this.setState({
                loading: false,
                data: data
            })
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    getEmpresas = async () => {
        this.setState({ loading: true, error: null });
        try {
          const response = await fetch("/api/empresas");
          const data = await response.json();
          const empresas = data.empresas.filter(act => {
            return act.Estado == "Activo";
          });
    
          this.setState({
            loading: false,
            dataEmpresas: empresas
          });
        } catch (error) {
          this.setState({ loading: false, error: error });
        }
    };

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

    EmpresaChange = e => {
        this.setState({ buscarEmpresa: e.target.value });
    }

    render(){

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
                        <form>
                        <div className="row form-group col-12">
                            <label className="labelAlmacen mr-3">Empresa</label>
                            <select
                                required
                                className="btn btn-outline-dark dropdown-toggle col-xs-2 mr-4"
                                aria-haspopup="true"
                                name="empresa"
                                value={this.state.buscarEmpresa}
                                onChange={this.EmpresaChange}
                            >
                                <option>Seleccionar Empresa</option>
                                {this.state.dataEmpresas.map(empresa => {
                                return (
                                    <option
                                    key={empresa.RazonSocial}
                                    value={empresa.RazonSocial}
                                    >
                                    {empresa.RazonSocial}
                                    </option>
                                );
                                })}
                            </select>
                        </div>
                            <div className="row form-group col-12">
                                <label className=" mr-3">Estado</label>
                                <select className="buscarEstado mr-3" onChange={this.EstadoChange}>
                                <option value="activo">Activos</option>
                                <option value="inactivo">Inactivos</option>
                                <option value="suspendido">Suspendidos</option>
                            </select>
                            <Link to="/empleados/addMaster/" className=" btn btn-primary" title="Nuevo Empleado">
                                Nuevo<i className="ml-1 fa fa-user-plus" title="Nuevo Empleado"></i>
                            </Link>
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
                return empleados.Nombres.concat(empleados.Apellidos)
                .toLowerCase().includes(this.state.buscar.toLowerCase()) && 
                empleados.Estado===this.state.buscarEstado 
                && empleados.RazonSocial === this.state.buscarEmpresa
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
                            <form>
                            <div className="row form-group col-12">
                                <label className="labelAlmacen mr-3">Empresa</label>
                                <select
                                    required
                                    className="btn btn-outline-dark dropdown-toggle col-xs-2 mr-4"
                                    aria-haspopup="true"
                                    name="empresa"
                                    value={this.state.buscarEmpresa}
                                    onChange={this.EmpresaChange}
                                >
                                    <option>Seleccionar Empresa</option>
                                    {this.state.dataEmpresas.map(empresa => {
                                    return (
                                        <option
                                        key={empresa.RazonSocial}
                                        value={empresa.RazonSocial}
                                        >
                                        {empresa.RazonSocial}
                                        </option>
                                    );
                                    })}
                                </select>
                            </div>
                                <div className="row form-group col-12">
                                    <label className=" mr-3">Estado</label>
                                    <select className="buscarEstado mr-3" onChange={this.EstadoChange}>
                                    <option value="activo">Activos</option>
                                    <option value="inactivo">Inactivos</option>
                                    <option value="suspendido">Suspendidos</option>
                                </select>
                                <Link to="/empleados/addMaster/" className=" btn btn-primary" title="Nuevo Empleado">
                                    Nuevo<i className="ml-1 fa fa-user-plus" title="Nuevo Empleado"></i>
                                </Link>
                                </div>
                                
                            </form>
                            <div className="mt-3">
                                <h3>No hay Resultados</h3>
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
                    <form>
                    <div className="row form-group col-12">
                        <label className="labelAlmacen mr-3">Empresa</label>
                            <select
                                required
                                className="btn btn-outline-dark dropdown-toggle col-xs-2 mr-4"
                                aria-haspopup="true"
                                name="empresa"
                                value={this.state.buscarEmpresa}
                                onChange={this.EmpresaChange}
                            >
                                <option>Seleccionar Empresa</option>
                                {this.state.dataEmpresas.map(empresa => {
                                return (
                                    <option
                                    key={empresa.RazonSocial}
                                    value={empresa.RazonSocial}
                                    >
                                    {empresa.RazonSocial}
                                    </option>
                                );
                                })}
                            </select>
                        </div>
                        <div className="row form-group col-12">
                            <label className=" mr-3">Estado</label>
                            <select className="buscarEstado mr-3" onChange={this.EstadoChange}>
                                <option value="activo">Activos</option>
                                <option value="inactivo">Inactivos</option>
                                <option value="suspendido">Suspendidos</option>
                            </select>
                            <Link to="/empleados/addMaster/" className=" btn btn-primary" title="Nuevo Empleado">
                                Nuevo<i className="ml-1 fa fa-user-plus" title="Nuevo Empleado"></i>
                            </Link>
                        </div>         
                    </form>

                    <div className="row">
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
                                            Header: "Empresa",
                                            id: "RazonSocial",
                                            headerClassName: "card-header bg-dark text-white",
                                            width:400,
                                            accessor: d => d.RazonSocial,
                                            filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, { keys: ["RazonSocial"] }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Nombres y Apellidos",
                                            id: "Nombres",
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
                                                    <Moment format="YYYY-MM-DD">{original.original.FechaIngreso}</Moment>
                                                )
                                            },
                                            accessor: d => d.FechaIngreso,
                                            filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, { keys: ["FechaIngreso"] }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Editar",
                                            headerClassName: "card-header bg-dark text-white",
                                            width:80,
                                            Cell: original => {
                                              return (
                                                <Link
                                                  to={
                                                    "/empleados/editMaster/" + original.original.IdEmpleado
                                                  }
                                                  className="btn btn-primary" title="Editar"
                                                >
                                                    <i className="fa fa-edit" title="Editar"></i>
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

export default EmpleadosMaster;