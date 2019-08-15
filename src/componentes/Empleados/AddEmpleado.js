import React from "react";
import "react-moment";
import { validarInputsEmpleado } from "./EmpleadoValidator";
import {notificationAdd,notificationError} from './EmpleadosNotify'
import "../styles/Empleados.css";
import EmpleadoForm from './EmpleadoForm'

class AddEmpleados extends React.Component {
  constructor() {
    super();
    this.state = {
      IdEmpresa: 1,
      Nombres: "",
      Apellidos: "",
      DNI: "",
      Telefono: "",
      Celular: "",
      FechaIngreso: "",
      Correo: "",
      Direccion: "",
      
      Errores: {
        DNI: "",
        Nombres: "",
        Apellidos: "",
        Telefono: "",
        Celular: "",
        Correo: ""
      }
    };
    this.newEmpleado = this.newEmpleado.bind(this);
    this.handleChange = this.handleChange.bind(this);
  }

  newEmpleado(e) {

    let valido = true
    Object.values(this.state.Errores).forEach(val=>{
      val.length>1 && (valido=false)
    })
    
    if (valido) {
      notificationAdd()
      fetch("/api/empleados/add", {
      method: "POST",
      body: JSON.stringify(this.state),
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      }
    })
      .then(res => res.json())
      .then(data => console.log(data))
      .catch(err => console.log(err));
      this.props.history.push('/empleados')

    } else {
      notificationError()
    }

    e.preventDefault();
  }

  handleChange(e) {
    e.preventDefault();
    const { name, value } = e.target;
    this.setState({
      [name]: value
    });

    let Errores = this.state.Errores;

    //mensajes de validacion
    validarInputsEmpleado(Errores, name, value);

    this.setState({ Errores, [name]: value });
  }

  render() {
    return (
      <React.Fragment>
        <div className="container">
          <div className="row">
            <div className="card cardEmpleados bg-light">
              <div className=" bg-dark text-white text-center card-header">Nuevo Empleado</div>
              <div className="card-content">
                {/*formulario de empleado*/}
                <EmpleadoForm 
                  onChange={this.handleChange}
                  onSubmit={this.newEmpleado}
                  state={this.state}
                />
              </div>
            </div>
          </div>
        </div>
      </React.Fragment>
    );
  }
}

export default AddEmpleados;
