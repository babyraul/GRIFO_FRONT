import React from "react";
import "react-moment";
import moment from "moment";
import {Link} from 'react-router-dom'
import {notificationSuccess,notificationError} from './EmpleadosNotify'
import { validarInputsEmpleado } from "./EmpleadoValidator";
import {CambiarEstadoEmpleado} from './EstadoEmpleados';

class EditarEmpleado extends React.Component {
  constructor() {
    super();
    this.state = {
      IdEmpleado: "",
      IdEmpresa: "",
      Nombres: "",
      Apellidos: "",
      DNI: "",
      Telefono: "",
      Celular: "",
      FechaIngreso: "",
      Estado: "",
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
    this.handleChange = this.handleChange.bind(this);
    this.getEmpleadoById = this.getEmpleadoById.bind(this);
    this.editEmpleado = this.editEmpleado.bind(this);
  }

  componentDidMount() {
    const IdEmpleado = this.props.match.params.IdEmpleado;
    this.getEmpleadoById(IdEmpleado);
  }

  getEmpleadoById(IdEmpleado) {
    console.log(IdEmpleado);
    fetch(`/api/empleados/edit/${IdEmpleado}`)
      .then(res => res.json())
      .then(data => {
        console.log(data[0]);
        this.setState({
          IdEmpleado: data[0].IdEmpleado,
          IdEmpresa: data[0].IdEmpresa,
          Nombres: data[0].Nombres,
          Apellidos: data[0].Apellidos,
          DNI: data[0].DNI,
          Telefono: data[0].Telefono,
          Celular: data[0].Celular,
          Correo: data[0].Correo,
          Direccion: data[0].Direccion,
          FechaIngreso: this.fecha(data[0].FechaIngreso),
          Estado: data[0].Estado
        });
      });
  }

  handleChange(e) {
    const { name, value } = e.target;
    this.setState({
      [name]: value
    });

    let Errores = this.state.Errores;

    //mensajes de validacion
    validarInputsEmpleado(Errores, name, value);

    this.setState({ Errores, [name]: value });
    console.log({ Errores, [name]: value })
  }



  editEmpleado(e) {
    //console.log(this.state.IdEmpleado);
    let valido = true
    Object.values(this.state.Errores).forEach(val=>{
      val.length>1 && (valido=false)
      //console.log(val,"is ",valido)
    })
    //si esta ok, muestra mensaje y edita
    if (valido) {
      notificationSuccess()
      fetch(`/api/empleados/edit/${this.state.IdEmpleado}`, {
        method: "PUT",
        body: JSON.stringify({
          Nombres: this.state.Nombres,
          Apellidos: this.state.Apellidos,
          DNI: this.state.DNI,
          Telefono: this.state.Telefono,
          Celular: this.state.Celular,
          FechaIngreso: this.state.FechaIngreso,
          Correo: this.state.Correo,
          Direccion: this.state.Direccion
        }),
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

  fecha(FechaIngreso) {
    return moment(FechaIngreso).format("YYYY-MM-DD");
  }

  render() {
    return (
      <React.Fragment>
      <div className="container">
        <div className="row">
          <div className="card cardEmpleados">
            <div className="card-content">
              <form onSubmit={this.editEmpleado}>
                <div className="row centerEmpleado">
                  <div className="col mb-2 mt-4">
                    <label className="labelEmpleado mr-3">DNI</label>
                    <input
                      className="inputEmpleado mr-4"
                      name="DNI"
                      onChange={this.handleChange}
                      type="text"
                      value={this.state.DNI}
                      placeholder="DNI"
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
                      type="text"
                      value={this.state.Nombres}
                      onChange={this.handleChange}
                      placeholder="Nombres"
                      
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
                      value={this.state.Apellidos}
                      placeholder="Apellidos"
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
                      value={this.state.Telefono}
                      placeholder="Teléfono"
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
                      value={this.state.Celular}
                      placeholder="Celular"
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
                      value={this.state.Correo}
                      placeholder="Correo"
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
                      value={this.state.Direccion}
                      placeholder="Dirección"
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col mb-2">
                    <label className="labelEmpleado mr-3">
                      Fecha de Ingreso
                    </label>
                    <input
                      className="inputfecha"
                      name="FechaIngreso"
                      onChange={this.handleChange}
                      type="date"
                      value={this.state.FechaIngreso}
                    />
                  </div>
                </div>
                <button
                  className="btn btn-primary btnsEmpleado mr-4 ml-4 mb-2"
                  type="submit"
                >
                  
                  Guardar
                </button>
                <Link className="btn btn-secondary btnsEmpleado mr-2 mb-2" to="/empleados">
                  Cancelar
                </Link>
                
              </form>
              {CambiarEstadoEmpleado(
                  this.state.Estado,
                  this.state.IdEmpleado,
                  this.state.Nombres,
                  this.state.Apellidos,
                  this.props.history
                )}
            </div>
          </div>
        </div>
      </div>
      </React.Fragment>
    );
  }
}

export default EditarEmpleado;
