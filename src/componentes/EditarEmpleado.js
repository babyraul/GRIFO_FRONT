import React from "react";
import "react-moment";
import moment from "moment";
import {validarInputsEmpleado} from "./EmpleadoValidator"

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
      Errores:{
        DNI:"",
        Nombres:"",
        Apellidos:"",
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
    
    let Errores=this.state.Errores
    
    validarInputsEmpleado(Errores,name,value)

    this.setState({Errores,[name]:value})
  }

  editEmpleado(e) {
    console.log(this.state.IdEmpleado)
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

    e.preventDefault();
    window.location.href = "/empleados";
  }

  fecha(FechaIngreso){
    return moment(FechaIngreso).format('YYYY-MM-DD')
  }

  render() {
    return (
      <div className="container">
        <div className="row">
          <div className="card">
            <div className="card-content">
              <form onSubmit={this.editEmpleado}>
                <div className="row">
                  <div className="col s10">
                    <label>DNI</label>
                    <input
                      name="DNI"
                      onChange={this.handleChange}
                      type="text"
                      value={this.state.DNI}
                      placeholder="DNI"
                    />
                    {this.state.Errores.DNI.length > 0 && (
                      <span>{this.state.Errores.DNI}</span>
                    )}
                  </div>
                </div>
                <div className="row">
                  <div className="col s10">
                    <label>Nombres</label>
                    <input
                      name="Nombres"
                      type="text"
                      value={this.state.Nombres}
                      onChange={this.handleChange}
                      placeholder="Nombres"
                      autoFocus
                    />
                    {this.state.Errores.Nombres.length > 0 && (
                      <span>{this.state.Errores.Nombres}</span>
                    )}
                  </div>
                </div>
                <div className="row">
                  <div className="col s10">
                    <label>Apellidos</label>
                    <input
                      name="Apellidos"
                      onChange={this.handleChange}
                      type="text"
                      value={this.state.Apellidos}
                      placeholder="Apellidos"
                    />
                    {this.state.Errores.Apellidos.length > 0 && (
                      <span>{this.state.Errores.Apellidos}</span>
                    )}
                  </div>
                </div>
                <div className="row">
                  <div className="col s10">
                    <label>Telefono</label>
                    <input
                      name="Telefono"
                      onChange={this.handleChange}
                      type="text"
                      value={this.state.Telefono}
                      placeholder="Teléfono"
                    />
                    {this.state.Errores.Telefono.length > 0 && (
                      <span>{this.state.Errores.Telefono}</span>
                    )}
                  </div>
                </div>
                <div className="row">
                  <div className="col s10">
                    <label>Celular</label>
                    <input
                      name="Celular"
                      onChange={this.handleChange}
                      type="text"
                      value={this.state.Celular}
                      placeholder="Celular"
                    />
                    {this.state.Errores.Celular.length > 0 && (
                      <span>{this.state.Errores.Celular}</span>
                    )}
                  </div>
                </div>
                <div className="row">
                  <div className="col s10">
                    <label>Correo</label>
                    <input
                      name="Correo"
                      onChange={this.handleChange}
                      type="email"
                      value={this.state.Correo}
                      placeholder="Correo"
                    />
                    {this.state.Errores.Correo.length > 0 && (
                      <span>{this.state.Errores.Correo}</span>
                    )}
                  </div>
                </div>
                <div className="row">
                  <div className="col s10">
                    <label>Direccion</label>
                    <input
                      name="Direccion"
                      onChange={this.handleChange}
                      type="text"
                      value={this.state.Direccion}
                      placeholder="Dirección"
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
                      value={this.state.FechaIngreso}
                    />
                  </div>
                </div>
                <button className="btn btn-primary" type="submit">
                  Guardar
                </button>
                <a className="btn btn-secondary" href="/empleados">
                  Cancelar
                </a>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default EditarEmpleado;
