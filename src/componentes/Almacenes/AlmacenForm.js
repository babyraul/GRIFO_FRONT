import React from "react";
import { Link } from "react-router-dom";
//import SelectSearch from "react-select-search";

class AlmacenForm extends React.Component {
  render() {
    return (
      <React.Fragment>
        <form onSubmit={this.props.onSubmit}>
          <div className="row form-group col-12">
            <div className="mt-4 col-12">
              <label className="labelAlmacen mr-3 col-3">Empresa</label>
              <select
                required
                className="btn btn-outline-dark dropdown-toggle col-8"
                aria-haspopup="true"
                name="empresa"
                value={this.props.state.IdEmpresa}
                onChange={this.props.EmpresaChange}
              >
                <option value="">--Seleccionar Empresa--</option>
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
            <div className="col-12">
              <label className="labelAlmacen mr-3 col-3">Localidad/Sede</label>
              <select
                required
                className="btn btn-outline-dark dropdown-toggle col-8"
                aria-haspopup="true"
                name="sucursal"
                value={this.props.state.IdSucursal}
                onChange={this.props.SucursalChange}
              >
                {this.props.state.sucursalesPorEmpresa.map(sucursal => {
                  return (
                    <option
                      key={sucursal.IdSucursal}
                      value={sucursal.IdSucursal}
                    >
                      {sucursal.Nombre}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>
          <div className="row form-group col-12">
            <div className="col-12">
              <label className="labelAlmacen mr-3 col-3">Responsable</label>
              <select
                required
                className="btn btn-outline-dark dropdown-toggle col-8"
                aria-haspopup="true"
                name=""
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

          {/* <div className="row form-group col-12">
            <div className="col-12">
              <label className="labelAlmacen mr-3 col-3">Responsable</label>
              <SelectSearch
                name="empleado"
                value={this.props.state.IdEmpleado}
                onChange={this.props.EmpleadoChange}
                options={this.props.state.empleadosPorEmpresa.map(empleado => {
                  return { key:empleado.IdEmpleado,
                    name: empleado.Nombres.concat(" ",empleado.Apellidos), 
                    value: empleado.IdEmpleado};
                })}
                className="select-search-box"
                placeholder="Selecciona"
                required
              />
            </div>
          </div> */}

          <div className="row form-group col-12">
            <div className="col-12">
              <label className="labelAlmacen mr-3 col-3">Teléfono</label>
              <input
                className="inputAlmacen col-3"
                name="Telefono"
                onChange={this.props.handleChange}
                type="text"
                value={this.props.state.Telefono}
                placeholder="Teléfono..."
                required
              />

              <label className="labelAlmacen mr-3">Celular</label>
              <input
                className="inputAlmacen col-3"
                name="Celular"
                onChange={this.props.handleChange}
                type="text"
                value={this.props.state.Celular}
                placeholder="Celular..."
                required
              />
            </div>
          </div>
          <div className="row form-group labelValidAlmacen col-12">
            <div className="col-2"></div>
              <div className="col-5">
                {this.props.state.Errores.Telefono.length > 0 && (
                <span>
                  {this.props.state.Errores.Telefono}
                </span>
              )}
              </div>
              <div className="col-5">
              {this.props.state.Errores.Celular.length > 0 && (
                <span>
                  {this.props.state.Errores.Celular}
                </span>
              )}
              </div>
          </div>
          <div className="row form-group col-12">
            <div className="col-12">
              <label className="labelAlmacen mr-3 col-3">Clase</label>
              <select
                required
                className="btn btn-outline-dark dropdown-toggle col-8"
                aria-haspopup="true"
                name="clase"
                value={this.props.state.Clase}
                onChange={this.props.ClaseChange}
              >
                <option value="PT">
                  (PT) Mercadería y Productos Terminados
                </option>
                <option value="IS">
                  (IS) MP, Insumos, Suministros y Otros
                </option>
                <option value="PP">(PP) Productos en Proceso</option>
                <option value="GE">(GE) General</option>
                <option value="OT">(OT) Otros</option>
              </select>
            </div>
          </div>
          <div className="row form-group col-12">
            <div className="col-12">
              <label className="labelAlmacen col-3 mr-2">Valorización</label>
              <input
                type="checkbox"
                name="Valorizacion"
                onChange={this.props.onChangeCheckBox}
                checked={this.props.state.Valorizacion}
              />
              <label className="labelAlmacen col-4 mr-2">Conteo de Monto</label>
              <input
                type="checkbox"
                name="ContMon"
                onChange={this.props.onChangeCheckBox}
                checked={this.props.state.ContMon}
              />
            </div>
          </div>
          <div className="row form-group col-12">
            <div className="col-12">
              <label className="labelAlmacen mr-3 col-3">Nombre / Descripción</label>
              <input
                className="inputLargeAlmacen col-8"
                name="Nombre"
                onChange={this.props.handleChange}
                type="text"
                value={this.props.state.Nombre}
                placeholder="Nombre..."
                required
              />
            </div>
          </div>
          <div className="row form-group col-12">
            <label className="labelAlmacen col-3">Ubicación</label>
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
          <div className="row form-group col-12">
            <div className="col-12">
              <label className="labelAlmacen mr-3 col-3">Dirección</label>
              <input
                className="inputLargeAlmacen col-8"
                name="Direccion"
                onChange={this.props.handleChange}
                type="text"
                value={this.props.state.Direccion}
                placeholder="Dirección..."
                required
              />
            </div>
          </div>
          <div className="row form-group col-12">
            <div className="col-12">
              <label className="labelAlmacen mr-3 col-3">Última Entrada</label>
              <input
                className="inputAlmacen col-3"
                name="UltimaEntrada"
                onChange={this.props.handleChange}
                type="number"
                step="any"
                min="0"
                max="999999.999999"
                value={this.props.state.UltimaEntrada}
                required
              />
              <label className="labelAlmacen mr-3">Última Salida</label>
              <input
                className="inputAlmacen col-3"
                name="UltimaSalida"
                onChange={this.props.handleChange}
                type="number"
                step="any"
                min="0"
                max="999999.999999"
                value={this.props.state.UltimaSalida}
                required
              />
            </div>
            <div className="row form-group labelValidAlmacen col-12">
              <div className="col-2"></div>
                <div className="col-5">
                  {this.props.state.Errores.UltimaEntrada.length > 0 && (
                  <span>
                    {this.props.state.Errores.UltimaEntrada}
                  </span>
                )}
                </div>
                <div className="col-5">
                {this.props.state.Errores.UltimaSalida.length > 0 && (
                  <span>
                    {this.props.state.Errores.UltimaSalida}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="row form-group col-12">
            <div className="col-12">
              <label className="labelAlmacen mr-3 col-3">Última Transferencia</label>
              <input
                className="inputAlmacen col-3"
                name="UltimaTransferencia"
                onChange={this.props.handleChange}
                type="number"
                step="any"
                min="0"
                max="999999.999999"
                value={this.props.state.UltimaTransferencia}
                required
              />
              <label className="labelAlmacen mr-3">Último Ajuste</label>
              <input
                className="inputAlmacen col-3"
                name="UltimoAjuste"
                onChange={this.props.handleChange}
                type="number"
                step="any" //acepta n cantidad de decimales
                min="0"
                max="999999.999999"
                value={this.props.state.UltimoAjuste}
                required
              />
            </div>
            <div className="row form-group labelValidAlmacen col-12">
              <div className="col-2"></div>
                <div className="col-5">
                  {this.props.state.Errores.UltimaTransferencia.length > 0 && (
                  <span>
                    {this.props.state.Errores.UltimaTransferencia}
                  </span>
                )}
                </div>
                <div className="col-5">
                  {this.props.state.Errores.UltimoAjuste.length > 0 && (
                    <span>
                      {this.props.state.Errores.UltimoAjuste}
                    </span>
                  )}
                </div>
            </div>
          </div>
          <div align="center">
            <button
              className="btn btn-primary mr-4 mb-2"
              type="submit"
            >
              Guardar<i className="ml-1 fa fa-save"></i>
            </button>
            <Link
              className="btn btn-secondary mb-2"
              to="/almacenes"
            >
              Volver<i className="ml-1 fa fa-backward"></i>
            </Link>
          </div>
        </form>
      </React.Fragment>
    );
  }
}
export default AlmacenForm;
