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
                                                    <a href={"/empleados/edit/"+empleados.IdEmpleado}> 
                                                       editar
                                                    </a>
                                                    <button onClick={()=>
                                                        this.DarBajaEmpleado(empleados.IdEmpleado,
                                                        empleados.Nombres,empleados.Apellidos)}>Dar de Baja
                                                    </button>
                                                    <button onClick={()=>
                                                        this.DarAltaEmpleado(empleados.IdEmpleado,
                                                            empleados.Nombres,empleados.Apellidos)}>Dar de Alta
                                                    </button>
                                                    <button onClick={()=>
                                                        this.SuspenderEmpleado(empleados.IdEmpleado,
                                                            empleados.Nombres,empleados.Apellidos)}>Suspender
                                                    </button>
                                                    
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