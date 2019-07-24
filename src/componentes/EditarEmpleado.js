import React from 'react';

class EditarEmpleado extends React.Component{
    
    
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
            empleado:{}

        }
        this.handleChange=this.handleChange.bind(this)
        this.getEmpleadoById=this.getEmpleadoById.bind(this)
    }

    componentDidMount(){
        
        const IdEmpleado=this.props.match.params.IdEmpleado      
        this.getEmpleadoById(IdEmpleado)
        
    }

    getEmpleadoById(IdEmpleado){
        console.log(IdEmpleado)
        fetch(`/api/empleados/edit/${IdEmpleado}`)
        .then(res=>res.json())
        .then(data => {
            console.log(data[0].Apellidos)
             this.setState({          
                Nombres: data.Nombres,
                Apellidos:data.Apellidos,
                IdEmpleado:data.IdEmpleado
            })
            
            
        })
     
    }

    handleChange(e){
    
        const {name,value}= e.target
        this.setState({
            [name]:value
        })
    }
    
    render(){
        return (
        <div>
            <div className="container">
                <div className="row">
                    <div className="col s12">
                        <div className="card">
                            <div className="card-content">
                                <form>
                                    <div className="row">
                                        <div className="col s10">
                                            <input name="Nombres" onChange={this.handleChange} 
                                            type="text" value={this.state.value} placeholder="Nombres" autoFocus/>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col s10">
                                            <input name="Apellidos" type="text" value={this.state.value} placeholder="Apellidos"/>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        )
        
    }
    
}

export default EditarEmpleado;