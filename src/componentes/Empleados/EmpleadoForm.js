import React from 'react'
import {Link} from 'react-router-dom'

class EmpleadoForm extends React.Component{
    render(){
        return (
            <React.Fragment>
            <form onSubmit={this.props.onSubmit}>
                <div className="row centerEmpleado">
                  <div className="col mb-2 mt-4">
                    <label className="labelEmpleado mr-3">DNI</label>
                    <input
                      className="inputEmpleado mr-4"
                      name="DNI"
                      onChange={this.props.onChange}
                      type="text"
                      value={this.props.state.DNI}
                      placeholder="DNI"
                      required
                      autoFocus
                    />
                    <button type="submit" 
                      onClick={this.props.onSubmitDNI} 
                      className="btn btn-success btnTraerEmpleado mr-4">Cargar Datos
                    </button>
                    <div className="labelValidEmpleado">
                      {this.props.state.Errores.DNI.length > 0 && (
                        <span>{this.props.state.Errores.DNI}</span>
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
                      value={this.props.state.Nombres}
                      required
                      onChange={this.props.onChange}
                      placeholder="Nombres"
                      
                    />
                    <div className="labelValidEmpleado">
                      {this.props.state.Errores.Nombres.length > 0 && (
                        <span>{this.props.state.Errores.Nombres}</span>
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
                      onChange={this.props.onChange}
                      type="text"
                      value={this.props.state.Apellidos}
                      required
                      placeholder="Apellidos"
                    />
                    <div className="labelValidEmpleado">
                      {this.props.state.Errores.Apellidos.length > 0 && (
                        <span>{this.props.state.Errores.Apellidos}</span>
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
                      onChange={this.props.onChange}
                      type="text"
                      value={this.props.state.Telefono}
                      placeholder="Teléfono"
                    />
                    <div className="labelValidEmpleado">
                      {this.props.state.Errores.Telefono.length > 0 && (
                        <span>{this.props.state.Errores.Telefono}</span>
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
                      onChange={this.props.onChange}
                      type="text"
                      value={this.props.state.Celular}
                      required
                      placeholder="Celular"
                    />
                    <div className="labelValidEmpleado">
                      {this.props.state.Errores.Celular.length > 0 && (
                        <span>{this.props.state.Errores.Celular}</span>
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
                      onChange={this.props.onChange}
                      type="email"
                      value={this.props.state.Correo}
                      required
                      placeholder="Correo"
                    />
                    <div className="labelValidEmpleado">
                      {this.props.state.Errores.Correo.length > 0 && (
                        <span>{this.props.state.Errores.Correo}</span>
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
                      onChange={this.props.onChange}
                      type="text"
                      value={this.props.state.Direccion}
                      required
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
                      onChange={this.props.onChange}
                      type="date"
                      value={this.props.state.FechaIngreso}
                      required
                    />
                  </div>
                </div>
                <div align="center">
                  <button
                    className="btn btn-primary btnsEmpleado mr-4 mb-2"
                    type="submit"
                  >
                    Guardar
                  </button>
                  <Link className="btn btn-secondary btnsEmpleado mb-2" to="/empleados">
                    Cancelar
                  </Link>
                </div>
              </form>
            </React.Fragment>
        )
    }
}

export default EmpleadoForm;