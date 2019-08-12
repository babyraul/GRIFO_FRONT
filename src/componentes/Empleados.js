import React from 'react';
import Moment from 'react-moment';
import './styles/Empleados.css';
import {Link} from 'react-router-dom'

class Empleados extends React.Component{

    constructor(){
        super()
        this.state={          
            buscar:'',
            buscarEstado:'activo',
            empleados:[],
            loading:true
        }
        this.BuscarEmpleados=this.BuscarEmpleados.bind(this)
        this.handleChange=this.handleChange.bind(this)
        this.handleChangeEstado=this.handleChangeEstado.bind(this)
    }

    componentDidMount(){
        this.getEmpleados();
        //setInterval(this.getEmpleados,2000)
    }

    /*componentDidUpdate(prevProps){
        console.log(this.props.empleados,"--",prevProps.empleados)
    }*/
    
    /*async getEmpleados(){
        this.setState({loading:true})

        await fetch('/api/empleados').then(res=>res.json())
        .then(data=>{
            
            this.setState({empleados: data,loading:false})
            
        })
    }*/
    getEmpleados = async () =>{
        this.setState({loading:true, error:null})
        try {
            const response = await fetch('/api/empleados');
            const data = await response.json();
            this.setState({
                loading: false,
                empleados: data
            })
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    BuscarEmpleados(e){
        console.log(this.state)
        e.preventDefault()

    }

    handleChange(e){
        const {name,value}=e.target
        
        this.setState({
            [name]:value
        })

        console.log(this.state)
        fetch(`/api/empleados/buscar=${value}&buscarEstado=${this.state.buscarEstado}`).then(res=>res.json())
        .then(data=>{
            
            this.setState({
                empleados: data
            })    
        })
    }

    handleChangeEstado(e){
        const {name,value}=e.target
        this.setState({
            [name]:value       
        })

        console.log(this.state)
        fetch(`/api/empleados/buscar=${this.state.buscar}&buscarEstado=${value}`).then(res=>res.json())
        .then(data=>{
            this.setState({
                empleados: data
            })
        })
    }
    render(){
        /*let filtrarEmpleados=this.state.empleados.filter(empleados=>{
            return empleados.Nombres.concat(empleados.Apellidos).concat(empleados.Estado) && empleados.Estado===this.state.buscarEstado
        })*/
        if (this.state.loading===true) {
            return (
                <React.Fragment>
                <div className="d-flex justify-content-center">
                    <label>Cargando...</label> 
                    <div className="spinner-border text-primary ml-3" role="status">
                        <span className="sr-only">Loading...</span>
                    </div>
                </div>
                </React.Fragment>
            )
        }

        if (this.state.empleados.length===0) {
            return(
                <React.Fragment>
                    <div className="container">
                    <form onSubmit={this.BuscarEmpleados} className="mb-3">
                        <input value={this.state.buscar} className="buscar mr-3" type="text" onChange={this.handleChange} name="buscar" placeholder="Buscar..."/>
                        <select className="buscarEstado mr-3" value={this.state.buscarEstado} onChange={this.handleChangeEstado} name="buscarEstado">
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
        }

        return(
            
            <React.Fragment>
                
                <div className="container">
                    <form onSubmit={this.BuscarEmpleados} className="mb-3">
                        <input value={this.state.buscar} className="buscar mr-3" type="text" onChange={this.handleChange} name="buscar" placeholder="Buscar..."/>
                        <select className="buscarEstado mr-3" value={this.state.buscarEstado} onChange={this.handleChangeEstado} name="buscarEstado">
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
                                <thead>
                                    <tr>
                                        <th>Nombres y Apellidos</th>
                                        <th>DNI</th>
                                        <th>Teléfono</th>
                                        <th>Celular</th>
                                        <th>Correo</th>
                                        <th>Estado</th>
                                        <th>Dirección</th>
                                        <th>Fecha de Ingreso</th>
                                        <th>Acción</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        this.state.empleados.map(empleados=>{
                                            return(
                                                <tr key={empleados.IdEmpleado}>
                                                    <td>{empleados.Nombres} {empleados.Apellidos}</td>
                                                    <td>{empleados.DNI}</td>
                                                    <td>{empleados.Telefono}</td>
                                                    <td>{empleados.Celular}</td>
                                                    <td>{empleados.Correo}</td>
                                                    <td>{empleados.Estado}</td>
                                                    <td>{empleados.Direccion}</td>
                                                    <td>
                                                    <Moment format="DD/MM/YYYY">{empleados.FechaIngreso}</Moment>
                                                    </td>
                                                    <td>
                                                        <Link to={"/empleados/edit/"+empleados.IdEmpleado}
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

export default Empleados;