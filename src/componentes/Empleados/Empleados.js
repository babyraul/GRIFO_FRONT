import React from 'react';
import Moment from 'react-moment';
import '../styles/Empleados.css';
import {Link} from 'react-router-dom'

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

        if (this.state.loading === true && this.state.data=== undefined) {
            return (
                <React.Fragment>
                <div className="d-flex justify-content-center">
                    <label>Cargando...</label> 
                    { <div className="spinner-border text-primary ml-3" role="status">
                        <span className="sr-only">Loading...</span>
                    </div> }
                </div>
                </React.Fragment>
            )
        }

        if (this.state.data.empleados.length===0) {
            return(
                <React.Fragment>
                    <div className="container">
                    <form className="mb-3 mt-3">
                        <input value={this.state.buscar} className="buscar mr-3" type="text" onChange={this.handleChange} name="buscar" placeholder="Buscar..."/>
                        <select className="buscarEstado mr-3" onChange={this.EstadoChange}>
                            <option value="activo">Activos</option>
                            <option value="inactivo">Inactivos</option>
                            <option value="suspendido">Suspendidos</option>
                        </select>
                        <Link to="/empleados/add/" className="btnsEmpleado btn btn-primary" >
                        <span className="glyphicon glyphicon-plus "></span>Nuevo</Link>
                    </form>
                    <div>
                        <h3>No se encontraron empleados</h3>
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
            return(
            <React.Fragment>
                
                <div className="container">
                    <form className="mb-3 mt-3">
                        <input value={this.state.buscar} className="buscar mr-3" type="text" onChange={this.handleChange} name="buscar" placeholder="Buscar..."/>
                        <select className="buscarEstado mr-3" value={this.state.buscarEstado} onChange={this.EstadoChange}>
                            <option value="activo">Activos</option>
                            <option value="inactivo">Inactivos</option>
                            <option value="suspendido">Suspendidos</option>
                        </select>
                        <Link to="/empleados/add/" className="btnsEmpleado btn btn-primary" >
                        <span className="glyphicon glyphicon-plus"></span>Nuevo</Link>
                    </form>

                    <div className="row">
                        <div id="table">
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

                        </div>
                    </div>
                </div>
            </React.Fragment>
            )
        }
    }
}

export default Empleados;