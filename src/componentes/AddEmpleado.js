import React from "react";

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
                    <input
                      name="Nombres"
                      onChange={this.handleChange}
                      type="text"
                      placeholder="Nombres"
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col s12">
                    <input
                      name="Apellidos"
                      onChange={this.handleChange}
                      type="text"
                      placeholder="Apellidos"
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col s6">
                    <input
                      name="DNI"
                      onChange={this.handleChange}
                      type="text"
                      placeholder="DNI"
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col s6">
                    <input
                      name="Telefono"
                      onChange={this.handleChange}
                      type="text"
                      placeholder="Teléfono"
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col s6">
                    <input
                      name="Celular"
                      onChange={this.handleChange}
                      type="text"
                      placeholder="Celular"
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col s12">
                    <input
                      name="Correo"
                      onChange={this.handleChange}
                      type="email"
                      placeholder="Correo"
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col s12">
                    <input
                      name="Direccion"
                      onChange={this.handleChange}
                      type="text"
                      placeholder="Dirección"
                    />
                  </div>
                </div>
                <div className="row">
                  <div className="col s12">
                    <input
                      name="FechaIngreso"
                      onChange={this.handleChange}
                      type="date"
                      placeholder="Fecha de ingreso"
                    />
                  </div>
                </div>
                <button className="btn btn-success" type="submit">Agregar</button>
                <a className="btn btn-secondary" href="/empleados">Cancelar</a>
              </form>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default AddEmpleados;
