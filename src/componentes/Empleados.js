import React from 'react';
import Moment from 'react-moment';
import './styles/Empleados.css';

class Empleados extends React.Component{

    constructor(){
        super()
        this.state={          
            buscar:'',
            buscarEstado:'activo',
            empleados:[]

        }
        this.BuscarEmpleados=this.BuscarEmpleados.bind(this)
        this.handleChange=this.handleChange.bind(this)
        this.handleChangeEstado=this.handleChangeEstado.bind(this)
    }

    componentDidMount(){
        this.getEmpleados()
    }

    getEmpleados(){
        fetch('/api/empleados').then(res=>res.json())
        .then(data=>{
            
            this.setState({empleados: data})
            
        })
    }

    BuscarEmpleados(e){
        console.log(this.state)
        e.preventDefault()

    }

    handleChange(e){
        //console.log(e.target.name,e.target.value)
        //console.log({value:e.target.value,name:e.target.name})
        const {name,value}=e.target
        
        this.setState({
            [name]:value
            //buscar:e.target.value
            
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
        //console.log(e.target.name,e.target.value)
        //console.log({value:e.target.value,name:e.target.name})
        const {name,value}=e.target
        
        this.setState({
            [name]:value
            //buscar:e.target.value
            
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
        return(
            
            <div className="container">
                <form onSubmit={this.BuscarEmpleados} className="mb-3">
                    <input value={this.state.buscar} className="buscar mr-3" type="text" onChange={this.handleChange} name="buscar" placeholder="Buscar..."/>
                    <select className="buscarEstado mr-3" value={this.state.buscarEstado} onChange={this.handleChangeEstado} name="buscarEstado">
                        <option value="activo">Activos</option>
                        <option value="inactivo">Inactivos</option>
                        <option value="suspendido">Suspendidos</option>
                    </select>
                    <a href="/empleados/add/" className="btnsEmpleado btn btn-primary" >
                    <span className="glyphicon glyphicon-plus"></span>Nuevo</a>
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
                                                    <a href={"/empleados/edit/"+empleados.IdEmpleado}
                                                    className="btnsEmpleado btn btn-primary"> 
                                                       editar
                                                    </a>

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
        )
    }
}

export default Empleados;