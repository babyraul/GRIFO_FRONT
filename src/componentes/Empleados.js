import React from 'react';

class Empleados extends React.Component{

    constructor(){
        super()
        this.state={
            IdEmpleado:'',
            IdEmpresa:'',
            Nombres:'',
            Apellidos:'',
            DNI:'',
            Telefono:'',
            Celular:'',
            FechaIngreso:'',
            Estado:'',
            Correo:'',
            Direccion:'',
            empleados:[]

        }
    }

    componentDidMount(){
        this.obtenerEmpleados()
    }

    obtenerEmpleados(){
        fetch('/api/empleados').then(res=>res.json())
        .then(data=>{
            
            this.setState({empleados: data})
            console.log(this.state.empleados)
        })
    }

    getEmpleadoId(IdEmpleado){
        console.log(IdEmpleado)
        fetch(`/api/empleados/edit/${IdEmpleado}`).then(res=>res.json())
        .then(data=>{
            console.log(data)
        })
        
    }

    render(){
        return(
            <div className="container">
                <div className="row">
                    <div className="col s8">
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
                                    <th>Estado</th>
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
                                                <td>{empleados.FechaIngreso}</td>
                                                <td>{empleados.Estado}</td>
                                                <td>
                                                    <button onClick={()=>this.getEmpleadoId(empleados.IdEmpleado)}>
                                                        Editar
                                                    </button>
                                                    <a href={"/api/empleados/edit/"+empleados.IdEmpleado}> 
                                                       edit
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