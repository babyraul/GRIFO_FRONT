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
            empleados:[]

        }
    }


    componentDidMount(){

        const IdEmpleado=this.props.match.params.IdEmpleado
        //console.log(this.props.match.params.IdEmpleado);       
        this.getEmpleadoById(IdEmpleado)
    }

    getEmpleadoById(IdEmpleado){
        console.log(IdEmpleado)
        fetch(`/api/empleados/edit/${IdEmpleado}`).then(res=>res.json())
        .then(data=>{
            console.log(data)
        })
        
    }
    
    render(){
        return (
        <p>asd</p>
        )
    }
}

export default EditarEmpleado;