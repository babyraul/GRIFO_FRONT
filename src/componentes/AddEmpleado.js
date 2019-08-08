import React from "react";
import "react-moment";
import {Link} from 'react-router-dom'
import { validarInputsEmpleado } from "./EmpleadoValidator";
import {notificationAdd,notificationError} from './EmpleadosNotify'
import "./styles/Empleados.css";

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
      
      setTimeout(()=>window.location.href = "/empleados",2000)
      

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
            <div className="card">
              <div className="card-content">
                <form onSubmit={this.newEmpleado}>
                  <div className="row centerEmpleado">
                    <div className="col mb-2 mt-4">
                      <label className="labelEmpleado mr-3">DNI</label>
                      <input
                        className="inputEmpleado mr-4"
                        name="DNI"
                        onChange={this.handleChange}
                        type="text"
                        placeholder="DNI..."
                        required
                        autoFocus
                      />
                      <div className="labelValidEmpleado">
                        {this.state.Errores.DNI.length > 0 && (
                          <span>{this.state.Errores.DNI}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="row centerEmpleado">
                    <div className="col mb-2">
                      <label className="labelEmpleado mr-3">Nombres</label>
                      <input
                        className="inputEmpleado mr-4"
                        name="Nombres"
                        onChange={this.handleChange}
                        type="text"
                        required
                        placeholder="Nombres..."
                      />
                      <div className="labelValidEmpleado">
                        {this.state.Errores.Nombres.length > 0 && (
                          <span>{this.state.Errores.Nombres}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="row centerEmpleado">
                    <div className="col mb-2">
                      <label className="labelEmpleado mr-3">Apellidos</label>
                      <input
                        className="inputEmpleado mr-4"
                        name="Apellidos"
                        onChange={this.handleChange}
                        type="text"
                        required
                        placeholder="Apellidos..."
                      />
                      <div className="labelValidEmpleado">
                        {this.state.Errores.Apellidos.length > 0 && (
                          <span>{this.state.Errores.Apellidos}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="row centerEmpleado">
                    <div className="col mb-2">
                      <label className="labelEmpleado mr-3">Telefono</label>
                      <input
                        className="inputEmpleado mr-4"
                        name="Telefono"
                        onChange={this.handleChange}
                        type="text"
                        placeholder="Teléfono..."
                      />
                      <div className="labelValidEmpleado">
                        {this.state.Errores.Telefono.length > 0 && (
                          <span>{this.state.Errores.Telefono}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="row centerEmpleado">
                    <div className="col mb-2">
                      <label className="labelEmpleado mr-3">Celular</label>
                      <input
                        className="inputEmpleado mr-4"
                        name="Celular"
                        onChange={this.handleChange}
                        type="text"
                        required
                        placeholder="Celular..."
                      />
                      <div className="labelValidEmpleado">
                        {this.state.Errores.Celular.length > 0 && (
                          <span>{this.state.Errores.Celular}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="row centerEmpleado">
                    <div className="col mb-2">
                      <label className="labelEmpleado mr-3">Correo</label>
                      <input
                        className="inputEmpleado mr-4"
                        name="Correo"
                        onChange={this.handleChange}
                        type="email"
                        required
                        placeholder="Correo..."
                      />
                      <div className="labelValidEmpleado">
                        {this.state.Errores.Correo.length > 0 && (
                          <span>{this.state.Errores.Correo}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="row centerEmpleado">
                    <div className="col mb-2">
                      <label className="labelEmpleado mr-3">Direccion</label>
                      <input
                        className="inputEmpleado mr-4"
                        name="Direccion"
                        onChange={this.handleChange}
                        type="text"
                        required
                        placeholder="Dirección..."
                      />
                    </div>
                  </div>
                  <div className="row">
                    <div className="col s12 mb-2">
                      <label className="labelEmpleado mr-3">
                        Fecha de Ingreso
                      </label>
                      <input
                        className="inputfecha"
                        name="FechaIngreso"
                        onChange={this.handleChange}
                        type="date"
                        required
                      />
                    </div>
                  </div>
                  <button
                    className="btn btn-primary btnsEmpleado mr-4 ml-4 mb-2"
                    type="submit"
                  >
                    Agregar
                  </button>
                  <Link
                    className="btn btn-secondary btnsEmpleado mb-2"
                    to="/empleados"
                  >
                    Cancelar
                  </Link>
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
