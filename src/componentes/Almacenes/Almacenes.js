import React from "react";
import { Link } from "react-router-dom";
import "../styles/Almacen.css";
import PageLoading from '../PageLoading.js';
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";

class Almacenes extends React.Component {
  constructor() {
    super();
    this.state = {
      buscarEstado: "Activo",
      buscar: "",
      buscarEmpresa: "",
      data: {//lista de almacenes
        results: []
      },
      dataEmpresas:[],
      loading: true,
      error: null
    };
    this.getAlmacenes = this.getAlmacenes.bind(this);
    this.getEmpresas = this.getEmpresas.bind(this);
    this.handleChange = this.handleChange.bind(this);
    this.EstadoChange = this.EstadoChange.bind(this);
  }

  componentDidMount() {
    this.getEmpresas();
    this.getAlmacenes();
    this.intervalo = setInterval(this.getAlmacenes, 3000);
  }

  componentWillUnmount() {
    clearInterval(this.intervalo);
  }

  getAlmacenes = async () => {
    this.setState({ loading: true, error: null });
    try {
      const response = await fetch("/api/almacenes");
      const data = await response.json();
      this.setState({
        loading: false,
        data: data
      });
    } catch (error) {
      this.setState({ loading: false, error: error });
    }
    //console.log(this.state.data)
  };

  getEmpresas = async () => {
    this.setState({ loading: true, error: null });
    try {
      const response = await fetch("/api/empresas");
      const data = await response.json();
      const empresas=data.empresas.filter(act=>{
        return act.Estado=='Activo'
      });
      this.setState({
        loading: false,
        dataEmpresas: empresas
      });
    } catch (error) {
      this.setState({ loading: false, error: error });
    }
    //console.log(this.state.dataEmpresas)
  };

  handleChange(e) {
    this.setState({
      buscar: e.target.value
    });
  }

  EstadoChange(e) {
    this.setState({
      buscarEstado: e.target.value
    });
  }

  EmpresaChange = e => {
    this.setState({
      buscarEmpresa: e.target.value
    });
    //console.log(this.state.buscarEmpresa);
  };

  //para mostrar si es principal 1 = Si , 0 = No
  showPrincipal(principal) {
    if (principal == 1) {
      return <td>Si</td>;
    } else {
      return <td>No</td>;
    }
  }

  render() {
    if (this.state.loading === true && this.state.data === undefined) {
      return (
        <React.Fragment>
          <Header
          parent_icon={parent_icon_header}
          child_icon={child_icon_header}
          parent="Almacenes"
          child="Lista"
        />
          <div className="d-flex justify-content-center">
            <label>Cargando...</label>
            <div className="spinner-border text-primary ml-3" role="status">
              <span className="sr-only">Loading...</span>
            </div>
          </div>
        </React.Fragment>
      );
    }
    //mientras carga
    if (this.state.data.results.length === 0) {
      return (
        <React.Fragment>
          <Header
          parent_icon={parent_icon_header}
          child_icon={child_icon_header}
          parent="Almacenes"
          child="Lista"
        />
          <div className="container">
            <form className="mb-3 mt-3">
              <div className="row form-group col-12">
                <label className="labelAlmacen mr-3">Empresa</label>
                <select
                  required
                  className="btn btn-outline-dark dropdown-toggle col-xs-2 mr-4"
                  aria-haspopup="true"
                  name="empresa"
                  value={this.state.buscarEmpresa}
                  onChange={this.EmpresaChange}
                >
                  <option>Seleccionar Empresa</option>
                  {this.state.dataEmpresas.map(empresa => {
                    return (
                      <option
                        key={empresa.RazonSocial}
                        value={empresa.RazonSocial}
                      >
                        {empresa.RazonSocial}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div className="row form-group col-12">
                <input
                  value={this.state.buscar}
                  className="buscar mr-3"
                  type="text"
                  onChange={this.handleChange}
                  name="buscar"
                  placeholder="Buscar..."
                />
                <select
                  className="buscarEstado mr-3"
                  value={this.state.buscarEstado}
                  onChange={this.EstadoChange}
                >
                  <option value="Activo">Activos</option>
                  <option value="Inactivo">Inactivos</option>
                </select>
                <Link
                  to="/almacenes/add/"
                  className="btnBuscarAlmacen btn btn-primary"
                >
                  <span className="glyphicon glyphicon-plus"></span>Nuevo
                </Link>
              </div>
            </form>
            <div>
             <PageLoading/>
            </div>
          </div>
        </React.Fragment>
      );
    } else {
      const filtrarAlmacenes = this.state.data.results.filter(almacenes => {
        return (
          almacenes.Nombre.toLowerCase().includes(
            this.state.buscar.toLowerCase()
          ) &&
          almacenes.Estado === this.state.buscarEstado &&
          almacenes.RazonSocial === this.state.buscarEmpresa
          //traer todos
          //almacenes.RazonSocial.includes(this.state.buscarEmpresa)  
        );
      });

      if (this.state.error) {
        return `Error: ${this.state.error.message}`;
      }
      //no hay coincidencias con la busqueda
      if (filtrarAlmacenes.length === 0) {
        return (
            <React.Fragment>
              <Header
              parent_icon={parent_icon_header}
              child_icon={child_icon_header}
              parent="Almacenes"
              child="Lista"
              />
            <div className="container">
              <form className="mb-3 mt-3">
                <div className="row form-group col-12">
                  <label className="labelAlmacen mr-3">Empresa</label>
                  <select
                    required
                    className="btn btn-outline-dark dropdown-toggle col-xs-2 mr-4"
                    aria-haspopup="true"
                    name="empresa"
                    value={this.state.buscarEmpresa}
                    onChange={this.EmpresaChange}
                  >
                    <option value="">Seleccionar Empresa</option>
                    {this.state.dataEmpresas.map(empresa => {
                      return (
                        <option
                          key={empresa.RazonSocial}
                          value={empresa.RazonSocial}
                        >
                          {empresa.RazonSocial}
                        </option>
                      );
                    })}
                  </select>
                </div>
                <div className="row form-group col-12">
                  <input
                    value={this.state.buscar}
                    className="buscar mr-3"
                    type="text"
                    onChange={this.handleChange}
                    name="buscar"
                    placeholder="Buscar..."
                  />
                  <select
                    className="buscarEstado mr-3"
                    value={this.state.buscarEstado}
                    onChange={this.EstadoChange}
                  >
                    <option value="Activo">Activos</option>
                    <option value="Inactivo">Inactivos</option>
                  </select>
                  <Link
                    to="/almacenes/add/"
                    className="btnBuscarAlmacen btn btn-primary"
                  >
                    <span className="glyphicon glyphicon-plus"></span>Nuevo
                  </Link>
                </div>
              </form>
              <div>
                <h3>No se encontraron almacenes</h3>
              </div>
            </div>
          </React.Fragment>
        );
      }

      return (
        <React.Fragment>
          <Header
          parent_icon={parent_icon_header}
          child_icon={child_icon_header}
          parent="Almacenes"
          child="Lista"
          />
          <div className="container">
            <form className="mb-3 mt-3">
              <div className="row form-group col-12">
                <label className="labelAlmacen mr-3">Empresa</label>
                <select
                  required
                  className="btn btn-outline-dark dropdown-toggle col-xs-2 mr-4"
                  aria-haspopup="true"
                  name="empresa"
                  value={this.state.buscarEmpresa}
                  onChange={this.EmpresaChange}
                >
                  <option>Seleccionar Empresa</option>
                  {this.state.dataEmpresas.map(empresa => {
                    return (
                      <option
                        key={empresa.RazonSocial}
                        value={empresa.RazonSocial}
                      >
                        {empresa.RazonSocial}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div className="row form-group col-12">
                <input
                  value={this.state.buscar}
                  className="buscar mr-3"
                  type="text"
                  onChange={this.handleChange}
                  name="buscar"
                  placeholder="Buscar..."
                />
                <select
                  className="buscarEstado mr-3"
                  value={this.state.buscarEstado}
                  onChange={this.EstadoChange}
                >
                  <option value="Activo">Activos</option>
                  <option value="Inactivo">Inactivos</option>
                </select>
                <Link
                  to="/almacenes/add/"
                  className="btnBuscarAlmacen btn btn-primary"
                >
                  <span className="glyphicon glyphicon-plus"></span>Nuevo
                </Link>
              </div>
            </form>

            <div className="row">
              <div id="tableAlmacen">
                <table className="table table-hover">
                  <thead className="text-center bg-dark text-white">
                    <tr>
                      <th>Nombre/Descripcion</th>
                      <th>Sucursal</th>
                      <th>Responsable</th>
                      <th>Dirección</th>
                      <th>Principal</th>
                      <th>Clase</th>
                      <th>Estado</th>
                      <th>Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtrarAlmacenes.map(alm => {
                      return (
                        <tr key={alm.IdAlmacen}>
                          <td>{alm.Nombre}</td>
                          <td>{alm.NombreSucursal}</td>
                          <td>{alm.NombresEmpleado}</td>
                          <td>
                            {alm.NombreUbigeo} - {alm.Direccion}
                          </td>
                          {this.showPrincipal(alm.EsPrincipal)}
                          <td>{alm.Clase}</td>
                          <td>{alm.Estado}</td>
                          <td>
                            <Link
                              to={"/almacenes/edit/" + alm.IdAlmacen}
                              className="btnsAlmcen btn btn-primary"
                            >
                              editar
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </React.Fragment>
      );
    }
  }
}

export default Almacenes;
