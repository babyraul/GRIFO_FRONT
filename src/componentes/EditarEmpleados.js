import React from "react";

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
      empleado: {}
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
          FechaIngreso: data[0].FechaIngreso,
          Estado:data[0].Estado
        });
      });
  }

  handleChange(e) {
    const { name, value } = e.target;
    this.setState({
      [name]: value
    });
  }

  fecha(FechaIngreso) {
    console.log(FechaIngreso);
  }

  editEmpleado(e){
      
      //console.log(this.state.IdEmpleado)
      fetch(`/api/empleados/edit/${this.state.IdEmpleado}`,{
          method:'PUT',
          body: JSON.stringify({
            Nombres: this.state.Nombres,
            Apellidos: this.state.Apellidos,
            DNI: this.state.DNI,
            Telefono: this.state.Telefono,
            Celular: this.state.Celular,
            FechaIngreso: this.state.FechaIngreso,
            Correo: this.state.Correo,
            Direccion: this.state.Direccion,
          }),
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
          }
      })
      .then(res => res.json())
      .then(data => console.log(data))
      .catch(err => console.log(err))
      
      e.preventDefault()
      window.location.href = "/empleados";
  }

  render() {
    return (
      <div>
        <div className="container">
          <div className="row">
            <div className="col s12">
              <div className="card">
                <div className="card-content">
                  <form onSubmit={this.editEmpleado}>
                    <div className="row">
                      <div className="col s10">
                        <input
                          name="Nombres"
                          type="text"
                          value={this.state.Nombres}
                          onChange={this.handleChange}
                          placeholder="Nombres"
                          autoFocus
                        />
                      </div>
                    </div>
                    <div className="row">
                      <div className="col s10">
                        <input
                          name="Apellidos"
                          onChange={this.handleChange}
                          type="text"
                          value={this.state.Apellidos}
                          placeholder="Apellidos"
                        />
                      </div>
                    </div>
                    <div className="row">
                      <div className="col s10">
                        <input
                          name="DNI"
                          onChange={this.handleChange}
                          type="text"
                          value={this.state.DNI}
                          placeholder="DNI"
                        />
                      </div>
                    </div>
                    <div className="row">
                      <div className="col s10">
                        <input
                          name="Telefono"
                          onChange={this.handleChange}
                          type="text"
                          value={this.state.Telefono}
                          placeholder="Teléfono"
                        />
                      </div>
                    </div>
                    <div className="row">
                      <div className="col s10">
                        <input
                          name="Celular"
                          onChange={this.handleChange}
                          type="text"
                          value={this.state.Celular}
                          placeholder="Celular"
                        />
                      </div>
                    </div>
                    <div className="row">
                      <div className="col s10">
                        <input
                          name="Correo"
                          onChange={this.handleChange}
                          type="email"
                          value={this.state.Correo}
                          placeholder="Correo"
                        />
                      </div>
                    </div>
                    <div className="row">
                      <div className="col s10">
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
                        <input
                          name="FechaIngreso"
                          onChange={this.handleChange}
                          type="date"
                          value={this.state.FechaIngreso}
                        />
                      </div>
                    </div>
                    <button className="btn btn-success" type="submit">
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
        </div>
      </div>
    );
  }
}

export default EditarEmpleado;
