import React from "react";
import "react-moment";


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
      Direccion: ""
    };
    this.newEmpleado = this.newEmpleado.bind(this);
    this.handleChange = this.handleChange.bind(this);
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
    window.location.href = "/empleados";
  }

  handleChange(e) {
    const { name, value } = e.target;
    this.setState({
      [name]: value
    });
  }

  render() {
    return (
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
    );
  }
}

export default AddEmpleados;
