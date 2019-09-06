import React from "react";
import { Link } from "react-router-dom";
import '../styles/Sucursal.css';

class SucursalForm extends React.Component {
  render() {
    return (
      <React.Fragment>
        <form onSubmit={this.props.onSubmit}>
          <div className="row form-group col-12">
            <div className="mt-4 col-12">
              <label className="labelSucursal mr-3 col-3">Empresa</label>
              <select
                required
                className="btn btn-outline-dark dropdown-toggle col-8"
                aria-haspopup="true"
                name="empresa"
                value={this.props.state.IdEmpresa}
                onChange={this.props.EmpresaChange}
              >
                {this.props.state.dataEmpresas.map(empresa => {
                  return (
                    <option key={empresa.ID} value={empresa.ID}>
                      {empresa.RazonSocial}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>
          <div className="row form-group col-12">
            <div className="col mb-2 col-12">
              <label className="labelSucursal mr-3 col-3">Responsable</label>
              <select
                required
                className="btn btn-outline-dark dropdown-toggle col-8"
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
          <div className="row form-group col-12">
            <div className="col mb-2 col-12">
              <label className="labelSucursal mr-3 col-3">Departamento</label>
              <select
                required
                className="btn btn-outline-dark dropdown-toggle col-4"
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
          <div className="row form-group col-12">
            <div className="col mb-2 col-12">
              <label  className="labelSucursal mr-3 col-3">Ciudad</label>
              <select
                required
                className="btn btn-outline-secondary dropdown-toggle col-4"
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
          <div className="row form-group col-12">
            <div className="col mb-2 col-12">
              <label  className="labelSucursal mr-3 col-3">Distrito</label>
              <select
                required
                className="btn btn-outline-dark dropdown-toggle col-4"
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
          <div className="row form-group col-12">
            <div className="mb-2 col-12">
              <label className="labelSucursal mr-3 col-3">Nombre Localidad</label>
              <input
                className="inputSucursal col-8"
                name="Nombre"
                onChange={this.props.onChange}
                type="text"
                value={this.props.state.Nombre}
                placeholder="Nombre..."
                required
              />
            </div>
          </div>
          <div className="row form-group col-12">
            <div className="col mb-2 col-12">
              <label className="labelSucursal mr-3 col-3">Dirección</label>
              <input
                className="inputSucursal col-8"
                name="Direccion"
                onChange={this.props.onChange}
                type="text"
                value={this.props.state.Direccion}
                placeholder="Dirección..."
                required
              />
            </div>
          </div>
          <div className="row form-group col-12">
            <div className="col mb-2 col-12">
              <label className="labelSucursal mr-3 col-3">Teléfono</label>
              <input
                className="inputSucursal col-8"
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
          <div className="row form-group col-12">
            <div className="col mb-2 col-12">
              <label className="labelSucursal mr-3 col-3">Celular</label>
              <input
                className="inputSucursal col-8"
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
          <div className="row form-group col-12">
            <div className="col mb-2 col-12">
              <label className="labelSucursal mr-3 col-3">Correo Electrónico</label>
              <input
                className="inputSucursal col-8"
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
          <div className="row form-group col-12">
            <div className="col-12">
              <label className="labelSucursal col-3">Ubigeo:</label>
              <label className="ubigeo col-2">{this.props.state.ubigeo}</label>
              <label className="col-3">Código Establecimiento</label>
              <input
                className="inputSucursal col-2"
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
              className="btn btn-primary mr-4"
              type="submit"
            >
              Guardar<i className="ml-1 fa fa-save"></i>
            </button>
            <Link
              className="btn btn-secondary"
              to="/sucursales"
            >
              Volver<i className="ml-1 fa fa-backward"></i>
            </Link>
          </div>
        </form>
      </React.Fragment>
    );
  }
}

export default SucursalForm;
