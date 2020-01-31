import React from "react";
import { Link } from "react-router-dom";

class EmpleadoForm extends React.Component {
  render() {
    return (
      <React.Fragment>
        <form onSubmit={this.props.onSubmit}>
          <div className="row form-group col-12">
            <div className="mt-4 col-12">
              <label className="labelEmpleado col-2">DNI</label>
              <input
                className="inputEmpleado col-5 mr-2"
                name="DNI"
                onChange={this.props.onChange}
                type="text"
                value={this.props.state.DNI}
                placeholder="DNI"
                required
                autoFocus
              />
              <button
                type="submit"
                onClick={this.props.onSubmitDNI}
                className="btn btn-success col-3"
                title="Traer datos desde RENIEC (Puede demorar)"
              >
                Cargar Datos
                <i
                  className="ml-1 fa fa-undo"
                  title="Traer datos desde RENIEC (Puede demorar)"
                ></i>
              </button>
              <div className="labelValidEmpleado">
                {this.props.state.Errores.DNI.length > 0 && (
                  <span>{this.props.state.Errores.DNI}</span>
                )}
              </div>
            </div>
          </div>
          <div className="row form-group col-12">
            <div className="col-12">
              <label className="labelEmpleado col-2">Nombres</label>
              <input
                className="inputEmpleado col-8"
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
          <div className="row form-group col-12">
            <div className="col-12">
              <label className="labelEmpleado col-2">Apellidos</label>
              <input
                className="inputEmpleado col-8"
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
          <div className="row form-group col-12">
            <div className="col-12">
              <label className="labelEmpleado col-2">Teléfono</label>
              <input
                className="inputSmallEmpleado col-3"
                name="Telefono"
                onChange={this.props.onChange}
                type="text"
                value={this.props.state.Telefono}
                placeholder="Teléfono"
              />
              <label className="labelEmpleado mr-3">Celular</label>
              <input
                className="inputSmallEmpleado col-3"
                name="Celular"
                onChange={this.props.onChange}
                type="text"
                value={this.props.state.Celular}
                required
                placeholder="Celular"
              />
            </div>
          </div>
          <div className="row form-group labelValidEmpleado col-12">
            <div className="col-5 ml-1">
              {this.props.state.Errores.Telefono.length > 0 && (
                <span>{this.props.state.Errores.Telefono}</span>
              )}
            </div>
            <div className="col-2">
              {this.props.state.Errores.Celular.length > 0 && (
                <span>{this.props.state.Errores.Celular}</span>
              )}
            </div>
          </div>
          <div className="row form-group col-12">
            <div className="col-12">
              <label className="labelEmpleado col-2">Correo</label>
              <input
                className="inputEmpleado col-8"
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
          <div className="row form-group col-12">
            <div className="col-12">
              <label className="labelEmpleado col-2">Direccion</label>
              <input
                className="inputEmpleado col-8"
                name="Direccion"
                onChange={this.props.onChange}
                type="text"
                value={this.props.state.Direccion}
                required
                placeholder="Dirección"
              />
            </div>
          </div>
          <div className="row form-group col-12">
            <div className="col-12">
              <label className="labelEmpleado col-2">Fecha de Ingreso</label>
              <input
                className="inputfecha"
                name="FechaIngreso"
                onChange={this.props.onChange}
                type="date"
                value={this.props.state.FechaIngreso}
                required
              />
              <div className="labelValidEmpleado">
                {this.props.state.Errores.FechaIngreso.length > 0 && (
                  <span>{this.props.state.Errores.FechaIngreso}</span>
                )}
              </div>
            </div>
          </div>
          <div align="center">
            <button className="btn btn-primary mr-4" type="submit">
              Guardar<i className="ml-1 fa fa-save"></i>
            </button>
            <Link className="btn btn-secondary" to={this.props.volver}>
              Volver<i className="ml-1 fa fa-backward"></i>
            </Link>
          </div>
        </form>
      </React.Fragment>
    );
  }
}

export default EmpleadoForm;
