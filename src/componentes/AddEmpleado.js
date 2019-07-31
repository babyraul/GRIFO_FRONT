import React from "react";
import "react-moment";

const NombresRegex = RegExp(/^[A-ZÑ][a-záéíóú'ñ]+(\s[A-ZÑ][a-záéíóú'ñ]+)?$/)
const DNIRegex = RegExp(/^[0-9]{8}$/)
const ApellidosRegex = RegExp(/^[A-ZÁÉÍÓÚÑ][a-záéíóú'ñ]+(\s[A-ZÁÉÍÓÚÑ][a-záéíóú'ñ]+)?$/)
const TelefonoRegex = RegExp(/^[0-9]{0,9}$/)
const CelularRegex = RegExp(/^(\+[0-9]{2}\s)?[0-9]{3}[\s\-]?[0-9]{3}\s?[0-9]{3,4}$/)
const CorreoRegex = RegExp(/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/)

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
      Errores:{
        DNI:"",
        Nombres:"",
        Apellidos:"",
        Telefono: "",
        Celular: "",
        FechaIngreso: "",
        Correo: ""
      }
    };
    this.newEmpleado = this.newEmpleado.bind(this);
    this.handleChange = this.handleChange.bind(this);
    this.validar=this.validar.bind(this)
  }
  
  newEmpleado(e) {
    //console.log(this.state)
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

    
    e.preventDefault();

    if (this.validar(this.state.Errores)) {
      console.log(this.state.DNI)
    }else {
      console.error('invalido')
    }
    
    window.location.href = "/empleados";
  }

  validar(Errores){
    let valido=true
  Object.values(Errores).forEach(val=>{
    val.lenght>0 && (valido=false)
  })
  return valido
  }

  handleChange(e) {
    const { name, value } = e.target;
    this.setState({
      [name]: value
    });

    let Errores=this.state.Errores

    switch (name) {
      case 'DNI':
        Errores.DNI=DNIRegex.test(value)
        ? ''
        : 'El Dni debe tener 8 números'
        break;
      case 'Nombres':
        Errores.Nombres=NombresRegex.test(value)
        ? ''
        : 'Los nombres deben empezar con Mayúscula'
        break;
      case 'Apellidos':
        Errores.Apellidos=ApellidosRegex.test(value)
        ? ''
        : 'Los Apellidos deben empezar con Mayúscula'
        break;
      case 'Telefono':
        Errores.Telefono=TelefonoRegex.test(value)
        ? ''
        : 'El numero de Teléfono no debe contener caracteres no numéricos'
        break;
      case 'Celular':
        Errores.Celular=CelularRegex.test(value)
        ? ''
        : 'Formato inválido'
        break;
      case 'Correo':
        Errores.Correo=CorreoRegex.test(value)
        ? ''
        : 'Formato de correo inválido'
        break;
      default:
        break;
    }

    this.setState({Errores,[name]:value})
  }

  render() {
    return (
      <React.Fragment>
      <div className="container">
        <div className="row">
          <div className="card">
            <div className="card-content">
              <form onSubmit={this.newEmpleado}>
                <div className="row">
                  <div className="col s12">
                    <label>DNI</label>
                    <input
                      name="DNI"
                      onChange={this.handleChange}
                      type="text"
                      placeholder="DNI..."
                      required
                      autoFocus
                    />
                    {this.state.Errores.DNI.length > 0 && (
                      <span>{this.state.Errores.DNI}</span>
                    )}
                  </div>
                </div>
                <div className="row">
                  <div className="col s12">
                    <label>Nombres</label>
                    <input
                      name="Nombres"
                      onChange={this.handleChange}
                      type="text"
                      required
                      placeholder="Nombres..."
                    />
                    {this.state.Errores.Nombres.length > 0 && (
                      <span>{this.state.Errores.Nombres}</span>
                    )}
                  </div>
                </div>
                <div className="row">
                  <div className="col s6">
                    <label>Apellidos</label>
                    <input
                      name="Apellidos"
                      onChange={this.handleChange}
                      type="text"
                      required
                      placeholder="Apellidos..."
                    />
                    {this.state.Errores.Apellidos.length > 0 && (
                      <span>{this.state.Errores.Apellidos}</span>
                    )}
                  </div>
                </div>
                <div className="row">
                  <div className="col s6">
                    <label>Telefono</label>
                    <input
                      name="Telefono"
                      onChange={this.handleChange}
                      type="text"
                      placeholder="Teléfono..."
                    />
                    {this.state.Errores.Telefono.length > 0 && (
                      <span>{this.state.Errores.Telefono}</span>
                    )}
                  </div>
                </div>
                <div className="row">
                  <div className="col s6">
                    <label>Celular</label>
                    <input
                      name="Celular"
                      onChange={this.handleChange}
                      type="text"
                      required
                      placeholder="Celular..."
                    />
                    {this.state.Errores.Celular.length > 0 && (
                      <span>{this.state.Errores.Celular}</span>
                    )}
                  </div>
                </div>
                <div className="row">
                  <div className="col s12">
                    <label>Correo</label>
                    <input
                      name="Correo"
                      onChange={this.handleChange}
                      type="email"
                      required
                      placeholder="Correo..."
                    />
                    {this.state.Errores.Correo.length > 0 && (
                      <span>{this.state.Errores.Correo}</span>
                    )}
                  </div>
                </div>
                <div className="row">
                  <div className="col s12">
                    <label>Direccion</label>
                    <input
                      name="Direccion"
                      onChange={this.handleChange}
                      type="text"
                      required
                      placeholder="Dirección..."
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col s12">
                    <label>Fecha de Ingreso</label>
                    <input
                      name="FechaIngreso"
                      onChange={this.handleChange}
                      type="date"                     
                      required
                    />
                  </div>
                </div>
                <button className="btn btn-primary" type="submit">
                  Agregar
                </button>
                <a className="btn btn-secondary" href="/empleados">
                  Cancelar
                </a>
              </form>
            </div>
          </div>
        </div>
      </div>

      </React.Fragment>
    );
  }
}

export default AddEmpleados;
