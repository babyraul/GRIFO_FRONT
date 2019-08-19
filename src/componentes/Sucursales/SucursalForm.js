import React from "react";
import { Link } from "react-router-dom";

class SucursalForm extends React.Component {
  render() {
    return (
      <React.Fragment>
        <form onSubmit={this.props.onSubmit}>
          <div className="row">
            <div className="col">
              <label>Empresa</label>
              <select
                required
                className="btn btn-outline-dark dropdown-toggle col-xs-2"
                aria-haspopup="true"
                name="empresa"
                value={this.props.state.IdEmpresa}
                onChange={this.props.EmpresaChange}
              >
                {this.props.state.dataEmpresas.empresas.map(empresa => {
                  return (
                    <option key={empresa.ID} value={empresa.ID}>
                      {empresa.NombreComercial}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>
          <div className="row">
            <div className="col">
              <label>Responsable</label>
              <select
                required
                className="btn btn-outline-dark dropdown-toggle col-xs-2"
                aria-haspopup="true"
                name="empleado"
                value={this.props.state.IdEmpleado}
                onChange={this.props.EmpleadoChange}
              >
                {this.props.state.empleadosPorEmpresa.map(empleado => {
                  return (
                    <option
                      key={empleado.IdEmpleado}
                      value={empleado.IdEmpleado}
                    >
                      {empleado.Nombres} {empleado.Apellidos}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>
          <div className="row">
            <div className="col">
              <label>Departamento</label>
              <select
                required
                className="btn btn-outline-dark dropdown-toggle col-3"
                aria-haspopup="true"
                aria-expanded="false"
                name="region"
                value={this.props.state.valueRegion}
                onChange={this.props.RegionChange}
              >
                {this.props.state.ubigeoReg.map(obj => {
                  return (
                    <option key={obj.IdUbigeo} value={obj.CodRegion}>
                      {obj.NombreUbigeo}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>
          <div className="row">
            <div className="col">
              <label>Ciudad</label>
              <select
                required
                className="btn btn-outline-secondary dropdown-toggle col-3"
                aria-haspopup="true"
                aria-expanded="false"
                name="provincia"
                value={this.props.state.valueProvincia}
                onChange={this.props.ProvinciaChange}
              >
                {this.props.state.ubigeoProv.map(obj => {
                  return (
                    <option key={obj.IdUbigeo} value={obj.CodProvincia}>
                      {obj.NombreUbigeo}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>
          <div className="row">
            <div className="col">
              <label>Distrito</label>
              <select
                required
                className="btn btn-outline-dark dropdown-toggle col-3"
                aria-haspopup="true"
                aria-expanded="false"
                id="distrito"
                value={this.props.state.valueDistrito}
                name="IdUbigeo"
                onChange={this.props.DistritoChange}
              >
                {this.props.state.ubigeoDis.map(obj => {
                  return (
                    <option key={obj.IdUbigeo} value={obj.IdUbigeo}>
                      {obj.NombreUbigeo}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>
          <div className="row">
            <div className="col">
              <label>Nombre Localidad</label>
              <input
                className="inputEmpleado mr-4"
                name="Nombre"
                onChange={this.props.onChange}
                type="text"
                value={this.props.state.Nombre}
                placeholder="Nombre..."
                required
              />
            </div>
          </div>
          <div className="row">
            <div className="col">
              <label>Dirección</label>
              <input
                className="inputEmpleado mr-4"
                name="Direccion"
                onChange={this.props.onChange}
                type="text"
                value={this.props.state.Direccion}
                placeholder="Dirección..."
                required
              />
            </div>
          </div>
          <div className="row">
            <div className="col">
              <label>Teléfono</label>
              <input
                className="inputEmpleado mr-4"
                name="Telefono"
                onChange={this.props.onChange}
                type="text"
                value={this.props.state.Telefono}
                placeholder="Teléfono..."
                required
              />
              <div className="labelValidEmpleado">
                {this.props.state.Errores.Telefono.length > 0 && (
                  <span>{this.props.state.Errores.Telefono}</span>
                )}
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col">
              <label>Celular</label>
              <input
                className="inputEmpleado mr-4"
                name="Celular"
                onChange={this.props.onChange}
                type="text"
                value={this.props.state.Celular}
                placeholder="Celular..."
                required
              />
              <div className="labelValidEmpleado">
                {this.props.state.Errores.Celular.length > 0 && (
                  <span>{this.props.state.Errores.Celular}</span>
                )}
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col">
              <label>Correo Electrónico</label>
              <input
                className="inputEmpleado mr-4"
                name="CorreoElectronico"
                onChange={this.props.onChange}
                type="email"
                value={this.props.state.CorreoElectronico}
                placeholder="Correo Electronico..."
                required
              />
              <div className="labelValidEmpleado">
                {this.props.state.Errores.CorreoElectronico.length > 0 && (
                  <span>{this.props.state.Errores.CorreoElectronico}</span>
                )}
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col">
              <label>Ubigeo: {this.props.state.ubigeo}</label>
              <label className="ml-3">Código Establecimiento</label>
              <input
                className="inputEmpleado mr-4"
                name="Codigo"
                onChange={this.props.onChange}
                type="text"
                value={this.props.state.Codigo}
                placeholder="Codigo..."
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
            <Link
              className="btn btn-secondary btnsEmpleado mb-2"
              to="/sucursales"
            >
              Cancelar
            </Link>
          </div>
        </form>
      </React.Fragment>
    );
  }
}

export default SucursalForm;
