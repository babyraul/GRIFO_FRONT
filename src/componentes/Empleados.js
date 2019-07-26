import React from 'react';
import Moment from 'react-moment';

class Empleados extends React.Component{

    constructor(){
        super()
        this.state={          
            buscar:'',
            empleados:[]

        }
        this.BuscarEmpleados=this.BuscarEmpleados.bind(this)
        this.handleChange=this.handleChange.bind(this)
    }

    componentDidMount(){
        this.getEmpleados()
    }

    getEmpleados(){
        fetch('/api/empleados').then(res=>res.json())
        .then(data=>{
            
            this.setState({empleados: data})
            console.log(this.state.empleados)
        })
    }

    /*getEmpleadoId(IdEmpleado){
        console.log(IdEmpleado)
        fetch(`/api/empleados/edit/${IdEmpleado}`).then(res=>res.json())
        .then(data=>{
            console.log(data)
        })
        
    }*/

    DarBajaEmpleado(IdEmpleado,Nombres,Apellidos){
        if (window.confirm(`¿Dar de Baja a: ${Nombres} ${Apellidos}?`)) {
            fetch(`/api/empleados/BajaEmpleado/${IdEmpleado}`)
            window.location.href="/empleados"
        }
        
    }

    DarAltaEmpleado(IdEmpleado,Nombres,Apellidos){
        if (window.confirm(`¿Dar de Alta a: ${Nombres} ${Apellidos}?`)){
            fetch(`/api/empleados/AltaEmpleado/${IdEmpleado}`)
            window.location.href="/empleados"
        }
    }

    SuspenderEmpleado(IdEmpleado,Nombres,Apellidos){
        if (window.confirm(`¿Suspender a: ${Nombres} ${Apellidos}?`)){
            fetch(`/api/empleados/SuspenderEmpleado/${IdEmpleado}`)
            window.location.href="/empleados"
        }
        
    }

    BuscarEmpleados(e){
        console.log(this.state)
        e.preventDefault()

    }

    EstadoEmpleado(Estado,IdEmpleado,Nombres,Apellidos){
        switch(Estado){
            case 'suspendido': return(
                <React.Fragment>
                    <button className="btn btn-success" onClick={()=>
                        this.DarAltaEmpleado(IdEmpleado,
                            Nombres,Apellidos)}>Dar de Alta
                    </button>

                    <button className="btn btn-danger" onClick={()=>
                        this.DarBajaEmpleado(IdEmpleado,
                            Nombres,Apellidos)}>Dar de Baja
                    </button>
                </React.Fragment>
            )
            case 'inactivo':return(
                <React.Fragment>
                    <button className="btn btn-success" onClick={()=>
                        this.DarAltaEmpleado(IdEmpleado,
                            Nombres,Apellidos)}>Dar de Alta
                    </button>
                </React.Fragment>
            )
            default:return(
                <React.Fragment>
                <button className="btn btn-warning" onClick={()=>
                    this.SuspenderEmpleado(IdEmpleado,
                        Nombres,Apellidos)}>Suspender
                </button>

                <button className="btn btn-danger" onClick={()=>
                    this.DarBajaEmpleado(IdEmpleado,
                    Nombres,Apellidos)}>Dar de Baja
                </button>
                </React.Fragment>
            )
        }
    }

    handleChange(e){
        //console.log(e.target.value)
        const {name,value}=e.target
        this.setState({
            [name]:value
        })
        fetch(`/api/empleados/${value}`).then(res=>res.json())
        .then(data=>{
            
            this.setState({empleados: data})
            console.log(this.state.empleados)
        })
    }

    render(){
        return(
            
            <div className="container">

                <form onSubmit={this.BuscarEmpleados}>
                    <label>Buscar: </label>
                    <input type="text" onChange={this.handleChange} name="buscar"/>
                    <a href="/empleados/add/" className="btn btn-primary" >Agregar</a>
                </form>

                <div className="row">
                    <div className="col s12">
                        <table>
                            <thead>
                                <tr>
                                    <th>Nombres y Apellidos</th>
                                    <th>DNI</th>
                                    <th>Teléfono</th>
                                    <th>Celular</th>
                                    <th>Correo</th>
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
                                                <td>{empleados.Direccion}</td>
                                                <Moment format="DD/MM/YYYY">{empleados.FechaIngreso}</Moment>
                                                <td>
                                                    <a href={"/empleados/edit/"+empleados.IdEmpleado}
                                                    className="btn btn-secondary"> 
                                                       editar
                                                    </a>
                                                    
                                                    {this.EstadoEmpleado(empleados.Estado,
                                                        empleados.IdEmpleado,
                                                        empleados.Nombres,empleados.Apellidos)}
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
