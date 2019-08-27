import React from "react";
import "react-moment";
import { Link } from "react-router-dom";

class AlmacenEdit extends React.Component {
  constructor() {
    super();
    this.state = {
      IdAlmacen: "",
      IdSucursal: "",
      IdEmpleado: "",
      IdEmpresa: "",
      Nombre: "",
      IdUbigeo: "",
      Direccion: "",
      Telefono: "",
      Celular: "",
      Estado: "",
      Valorizacion: "",
      ContMon: "",
      UltimaEntrada: "",
      UltimaSalida: "",
      UltimaTransferencia: "",
      UltimoAjuste: "",
      Clase: "",
      Errores: {
        Nombre: "",
        Telefono: "",
        Celular: ""
      },
      data: {
        ubigeos: []
      },

      dataEmpresas: {
        empresas: []
      },

      dataEmpleados: {
        empleados: []
      },
      dataSucursales: {
        sucursales: []
      },
      empleadosPorEmpresa: [],
      sucursalesPorEmpresa: [],
      ubigeoReg: [],
      ubigeoProv: [],
      ubigeoDis: [],
      valueRegion: null,
      valueProvincia: null,
      valueDistrito: null,
      ubigeo: null
    };
    this.getAlmacenById = this.getAlmacenById.bind(this);
    this.getUbigeoById = this.getUbigeoById.bind(this);
    this.getEmpleados = this.getEmpleados.bind(this);
    this.getEmpleadoById = this.getEmpleadoById.bind(this);
    this.getEmpresas = this.getEmpresas.bind(this);
    this.getSucursales = this.getSucursales.bind(this);
    this.getSucursalById = this.getSucursalById.bind(this);
    this.RegionChange = this.RegionChange.bind(this);
    this.ProvinciaChange = this.ProvinciaChange.bind(this);
    this.DistritoChange = this.DistritoChange.bind(this);
    this.traerEmpleadoPorEmpresa = this.traerEmpleadoPorEmpresa.bind(this);
    this.traerSucursalesPorEmpresa = this.traerSucursalesPorEmpresa.bind(this);
    this.traerUbigeoPorProvincia = this.traerUbigeoPorProvincia.bind(this);
    this.traerUbigeoPorDistrito = this.traerUbigeoPorDistrito.bind(this);
    this.handleChange = this.handleChange.bind(this);
    this.editAlmacen = this.editAlmacen.bind(this);
  }

  componentDidMount() {
    const IdAlmacen = this.props.match.params.IdAlmacen;
    this.getAlmacenById(IdAlmacen);
  }

  getAlmacenById(IdAlmacen) {
    //console.log(IdAlmacen);
    fetch(`/api/almacenes/edit/${IdAlmacen}`)
      .then(res => res.json())
      .then(data => {
        console.log(data[0]);
        this.getEmpresas();
        this.getEmpleados(data[0].IdEmpresa);
        this.getSucursales(data[0].IdEmpresa);
        this.getUbigeo(data[0].IdUbigeo);
        this.setState({
          IdAlmacen: data[0].IdAlmacen,
          IdSucursal: data[0].IdSucursal,
          IdEmpleado: data[0].IdEmpleado,
          Nombre: data[0].Nombre,
          IdUbigeo: data[0].IdUbigeo,
          Direccion: data[0].Direccion,
          Telefono: data[0].Telefono,
          Celular: data[0].Celular,
          Valorizacion: data[0].Valorizacion,
          ContMon: data[0].ContMon,
          UltimaEntrada: data[0].UltimaEntrada,
          Estado: data[0].Estado,
          UltimaSalida: data[0].UltimaSalida,
          UltimaTransferencia: data[0].UltimaTransferencia,
          UltimoAjuste: data[0].UltimoAjuste,
          Clase: data[0].Clase,
          IdEmpresa: data[0].IdEmpresa
        });
      });
  }

  getEmpresas = async () => {
    this.setState({ loading: true, error: null });
    try {
      const response = await fetch("/api/empresas");
      const data = await response.json();
      //console.log(data)
      this.setState({
        loading: false,
        dataEmpresas: data
      });
    } catch (error) {
      this.setState({ loading: false, error: error });
    }
  };

  getEmpleados = async IdEmpresa => {
    this.setState({ loading: true, error: null });
    try {
      const response = await fetch("/api/empleados");
      const data = await response.json();
      this.setState({
        loading: false,
        dataEmpleados: data
      });
      //console.log(data)
      await Promise.all([this.getEmpleadoById(IdEmpresa)]);
    } catch (error) {
      this.setState({ loading: false, error: error });
    }
  };

  getSucursales = async IdEmpresa => {
    this.setState({ loading: true, error: null });
    try {
      const response = await fetch("/api/sucursales");
      const data = await response.json();
      this.setState({
        loading: false,
        dataSucursales: data
      });
      //console.log(data)
      await Promise.all([this.getSucursalById(IdEmpresa)]);
    } catch (error) {
      this.setState({ loading: false, error: error });
    }
  };

  getEmpleadoById = async IdEmpresa => {
    /*this.state.empleadosPorEmpresa = this.state.dataEmpleados.empleados.filter((empleadosP) => {
          return empleadosP.IdEmpresa == IdEmpresa
        })*/
    this.setState({
      empleadosPorEmpresa: this.state.dataEmpleados.empleados.filter(
        empleadosP => {
          return empleadosP.IdEmpresa === IdEmpresa;
        }
      )
    });
  };

  getSucursalById = async IdEmpresa => {
    /*this.state.empleadosPorEmpresa = this.state.dataEmpleados.empleados.filter((empleadosP) => {
          return empleadosP.IdEmpresa == IdEmpresa
        })*/
    this.setState({
      sucursalesPorEmpresa: this.state.dataSucursales.sucursales.filter(
        sucursalesP => {
          return sucursalesP.IdEmpresa === IdEmpresa;
        }
      )
    });
  };

  getUbigeo = async IdUbigeo => {
    this.setState({ loading: true, error: null });
    try {
      const response = await fetch("/api/ubigeos/ubigRegion");
      const data = await response.json();

      this.setState({
        loading: false,
        data: data,
        valueRegion: data.ubigeos[IdUbigeo - 1].CodRegion,
        valueProvincia: data.ubigeos[IdUbigeo - 1].CodProvincia,
        valueDistrito: data.ubigeos[IdUbigeo - 1].IdUbigeo,
        IdUbigeo: data.ubigeos[IdUbigeo - 1].IdUbigeo,
        ubigeo: data.ubigeos[IdUbigeo - 1].Ubigeo
      });

      await Promise.all([this.getUbigeoById()]);
    } catch (error) {
      this.setState({ loading: false, error: error });
    }
  };

  getUbigeoById = async () => {
    //Filtros

    this.state.ubigeoReg = this.state.data.ubigeos.filter(ubigeoR => {
      return ubigeoR.CodProvincia === "00" && ubigeoR.CodDistrito === "00";
    });

    this.state.ubigeoProv = this.state.data.ubigeos.filter(ubigeoP => {
      return (
        ubigeoP.CodRegion === this.state.valueRegion &&
        ubigeoP.CodProvincia !== "00" &&
        ubigeoP.CodDistrito === "00"
      );
    });

    this.state.ubigeoDis = this.state.data.ubigeos.filter(ubigeoD => {
      return (
        ubigeoD.CodRegion === this.state.valueRegion &&
        ubigeoD.CodProvincia === this.state.valueProvincia &&
        ubigeoD.Ubigeo !== null
      );
    });
    this.setState({
      valueProvincia: this.state.valueProvincia,
      valueDistrito: this.state.valueDistrito,
      IdUbigeo: this.state.IdUbigeo
    });
  };

  traerUbigeoPorProvincia = async idRegion => {
    this.state.ubigeoProv = this.state.data.ubigeos.filter(ubigeoP => {
      return (
        ubigeoP.CodRegion === idRegion &&
        ubigeoP.CodProvincia !== "00" &&
        ubigeoP.CodDistrito === "00"
      );
    });
    this.setState({ valueProvincia: this.state.ubigeoProv[0].CodProvincia });
  };

  traerUbigeoPorDistrito = async (idRegion, idProvincia) => {
    this.state.ubigeoDis = this.state.data.ubigeos.filter(ubigeoD => {
      return (
        ubigeoD.CodRegion === idRegion &&
        ubigeoD.CodProvincia === idProvincia &&
        ubigeoD.Ubigeo !== null
      );
    });
    this.setState({
      valueDistrito: this.state.ubigeoDis[0].CodDistrito,
      IdUbigeo: this.state.ubigeoDis[0].IdUbigeo,
      //para el label de ubigeo
      ubigeo: this.state.ubigeoDis[0].Ubigeo
    });
  };

  traerEmpleadoPorEmpresa = async IdEmpresa => {
    this.state.empleadosPorEmpresa = this.state.dataEmpleados.empleados.filter(
      empleadosP => {
        return empleadosP.IdEmpresa == IdEmpresa;
      }
    );

    //si hay empleados hace el setstate
    if (this.state.empleadosPorEmpresa[0]) {
      this.setState({
        IdEmpleado: this.state.empleadosPorEmpresa[0].IdEmpleado
      });
    }
  };

  traerSucursalesPorEmpresa = async IdEmpresa => {
    this.state.sucursalesPorEmpresa = this.state.dataSucursales.sucursales.filter(
      sucursalesP => {
        return sucursalesP.IdEmpresa == IdEmpresa;
      }
    );

    //si hay empleados hace el setstate
    if (this.state.sucursalesPorEmpresa[0]) {
      this.setState({
        IdSucursal: this.state.sucursalesPorEmpresa[0].IdSucursal
      });
    }
  };

  RegionChange = event => {
    this.setState({ valueRegion: event.target.value });
    this.traerUbigeoPorProvincia(event.target.value);
    this.traerUbigeoPorDistrito(
      event.target.value,
      this.state.ubigeoProv[0].CodProvincia
    );
  };

  ProvinciaChange = event => {
    this.setState({ valueProvincia: event.target.value });
    this.traerUbigeoPorDistrito(this.state.valueRegion, event.target.value);
  };

  DistritoChange = event => {
    this.setState({
      IdUbigeo: event.target.value,
      valueDistrito: event.target.value
    });
  };

  handleChange = event => {
    const { name, value } = event.target;
    this.setState({
      [name]: value
    });
    let Errores = this.state.Errores;

    //mensajes de validacion
    //validarInputsSucursal(Errores, name, value);

    this.setState({ Errores, [name]: value });
  };

  EmpresaChange = e => {
    this.setState({ IdEmpresa: e.target.value });
    //console.log(e.target.value);
    this.traerEmpleadoPorEmpresa(e.target.value);
    this.traerSucursalesPorEmpresa(e.target.value);
  };

  EmpleadoChange = e => {
    this.setState({ IdEmpleado: e.target.value });
    //console.log(e.target.value,"--");
  };

  SucursalChange = e => {
    this.setState({ IdSucursal: e.target.value });
    //console.log(e.target.value,"--");
  };

  ClaseChange = e => {
    this.setState({ Clase: e.target.value });
    //console.log(this.state.Clase);
  };

  onChangeCheckBox = e => {
    const { name, checked } = e.target;
    this.setState({
      [name]: checked
    });
    //console.log(this.state)
  };

  editAlmacen(e) {
    let valido = true;
    Object.values(this.state.Errores).forEach(val => {
      val.length > 1 && (valido = false);
    });
    //si esta ok, muestra mensaje y edita
    if (valido) {
      //notificationSuccess()
      fetch(`/api/almacenes/edit/${this.state.IdAlmacen}`, {
        method: "PUT",
        body: JSON.stringify({
          IdAlmacen: this.state.IdAlmacen,
          IdSucursal: this.state.IdSucursal,
          IdEmpleado: this.state.IdEmpleado,
          Nombre: this.state.Nombre,
          IdUbigeo: this.state.IdUbigeo,
          Direccion: this.state.Direccion,
          Telefono: this.state.Telefono,
          Celular: this.state.Celular,
          Valorizacion: this.state.Valorizacion,
          ContMon: this.state.ContMon,
          UltimaEntrada: this.state.UltimaEntrada,
          UltimaSalida: this.state.UltimaSalida,
          UltimaTransferencia: this.state.UltimaTransferencia,
          UltimoAjuste: this.state.UltimoAjuste,
          Clase: this.state.Clase
        }),
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json"
        }
      })
        .then(res => res.json())
        .then(data => console.log(data))
        .catch(err => console.log(err));
      this.props.history.push("/almacenes");
    } else {
      //notificacion de error
      //notificationError()
    }

    e.preventDefault();
  }

  render() {
    return (
      <React.Fragment>
        <div className="container">
          <div className="row">
            <div className="card cardAlmacen bg-light">
              <div className=" bg-dark text-white text-center card-header">
                Editar Almacén
              </div>
              <div className="card-content">
                <form onSubmit={this.editAlmacen}>
                  <div className="row form-group">
                    <div className="mt-4 col-12">
                      <label className="labelAlmacen mr-3">Empresa</label>
                      <select
                        required
                        className="btn btn-outline-dark dropdown-toggle col-xs-2 mr-4"
                        aria-haspopup="true"
                        name="empresa"
                        value={this.state.IdEmpresa}
                        onChange={this.EmpresaChange}
                      >
                        {this.state.dataEmpresas.empresas.map(empresa => {
                          return (
                            <option key={empresa.ID} value={empresa.ID}>
                              {empresa.RazonSocial}
                            </option>
                          );
                        })}
                      </select>
                    </div>
                  </div>
                  <div className="row form-group">
                    <div className="col mb-2 col-12">
                      <label className="labelAlmacen mr-3">
                        Localidad/Sede
                      </label>
                      <select
                        required
                        className="btn btn-outline-dark dropdown-toggle col-xs-2 mr-4"
                        aria-haspopup="true"
                        name="sucursal"
                        value={this.state.IdSucursal}
                        onChange={this.SucursalChange}
                      >
                        {this.state.sucursalesPorEmpresa.map(sucursal => {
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
                  <div className="row form-group">
                    <div className="col mb-2 col-12">
                      <label className="labelAlmacen mr-3">Responsable</label>
                      <select
                        required
                        className="btn btn-outline-dark dropdown-toggle col-xs-2 mr-4"
                        aria-haspopup="true"
                        name="empleado"
                        value={this.state.IdEmpleado}
                        onChange={this.EmpleadoChange}
                      >
                        {this.state.empleadosPorEmpresa.map(empleado => {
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
                  <div className="row form-group">
                    <div className="col mb-2 col-12">
                      <label className="labelAlmacen mr-3">Teléfono</label>
                      <input
                        className="inputAlmacen mr-4"
                        name="Telefono"
                        onChange={this.handleChange}
                        type="text"
                        value={this.state.Telefono}
                        placeholder="Teléfono..."
                        required
                      />

                      <label className="labelAlmacen mr-3">Celular</label>
                      <input
                        className="inputAlmacen mr-4"
                        name="Celular"
                        onChange={this.handleChange}
                        type="text"
                        value={this.state.Celular}
                        placeholder="Celular..."
                        required
                      />
                      <div className="labelValidEmpleado">
                        {this.state.Errores.Telefono.length > 0 && (
                          <span>{this.state.Errores.Telefono}</span>
                        )}
                      </div>
                      <div className="labelValidEmpleado">
                        {this.state.Errores.Celular.length > 0 && (
                          <span>{this.state.Errores.Celular}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="row form-group">
                    <div className="col mb-2 col-12">
                      <label className="labelAlmacen mr-3">Clase</label>
                      <select
                        required
                        className="btn btn-outline-dark dropdown-toggle col-xs-2 mr-4"
                        aria-haspopup="true"
                        name="clase"
                        value={this.state.Clase}
                        onChange={this.ClaseChange}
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
                  <div className="row form-group">
                    <div className="col mb-2 col-12">
                      <label>Valorización</label>
                      <input
                        type="checkbox"
                        name="Valorizacion"
                        onChange={this.onChangeCheckBox}
                        checked={this.state.Valorizacion}
                      />
                      <label>Conteo de Monto</label>
                      <input
                        type="checkbox"
                        name="ContMon"
                        onChange={this.onChangeCheckBox}
                        checked={this.state.ContMon}
                      />
                    </div>
                  </div>
                  <div className="row form-group">
                    <div className="col mb-2 col-12">
                      <label className="labelAlmacen mr-3">
                        Nombre/Descripción
                      </label>
                      <input
                        className="inputAlmacen mr-4"
                        name="Nombre"
                        onChange={this.handleChange}
                        type="text"
                        value={this.state.Nombre}
                        placeholder="Nombre..."
                        required
                      />
                    </div>
                  </div>
                  <div className="row form-group">
                    <div className="col mb-2 col-12">
                      <label className="labelAlmacen mr-3">Ubicación</label>
                      <select
                        required
                        className="btn btn-outline-dark dropdown-toggle mr-4"
                        aria-haspopup="true"
                        aria-expanded="false"
                        name="region"
                        value={this.state.valueRegion}
                        onChange={this.RegionChange}
                      >
                        {this.state.ubigeoReg.map(obj => {
                          return (
                            <option key={obj.IdUbigeo} value={obj.CodRegion}>
                              {obj.NombreUbigeo}
                            </option>
                          );
                        })}
                      </select>
                      <select
                        required
                        className="btn btn-outline-secondary dropdown-toggle mr-4"
                        aria-haspopup="true"
                        aria-expanded="false"
                        name="provincia"
                        value={this.state.valueProvincia}
                        onChange={this.ProvinciaChange}
                      >
                        {this.state.ubigeoProv.map(obj => {
                          return (
                            <option key={obj.IdUbigeo} value={obj.CodProvincia}>
                              {obj.NombreUbigeo}
                            </option>
                          );
                        })}
                      </select>
                      <select
                        required
                        className="btn btn-outline-dark dropdown-toggle mr-4"
                        aria-haspopup="true"
                        aria-expanded="false"
                        id="distrito"
                        value={this.state.valueDistrito}
                        name="IdUbigeo"
                        onChange={this.DistritoChange}
                      >
                        {this.state.ubigeoDis.map(obj => {
                          return (
                            <option key={obj.IdUbigeo} value={obj.IdUbigeo}>
                              {obj.NombreUbigeo}
                            </option>
                          );
                        })}
                      </select>
                    </div>
                  </div>
                  <div className="row form-group">
                    <div className="col mb-2 col-12">
                      <label className="labelAlmacen mr-3">Dirección</label>
                      <input
                        className="inputAlmacen mr-4"
                        name="Direccion"
                        onChange={this.handleChange}
                        type="text"
                        value={this.state.Direccion}
                        placeholder="Dirección..."
                        required
                      />
                    </div>
                  </div>
                  <div className="row form-group">
                    <div className="col mb-2 col-12">
                      <label className="labelAlmacen mr-3">
                        Última Entrada
                      </label>
                      <input
                        className="inputAlmacen mr-4"
                        name="UltimaEntrada"
                        onChange={this.handleChange}
                        type="text"
                        value={this.state.UltimaEntrada}
                        required
                      />
                      <label className="labelAlmacen mr-3">Última Salida</label>
                      <input
                        className="inputAlmacen mr-4"
                        name="UltimaSalida"
                        onChange={this.handleChange}
                        type="text"
                        value={this.state.UltimaSalida}
                        required
                      />
                    </div>
                  </div>
                  <div className="row form-group">
                    <div className="col mb-2 col-12">
                      <label className="labelAlmacen mr-3">
                        Última Transferencia
                      </label>
                      <input
                        className="inputAlmacen mr-4"
                        name="UltimaTransferencia"
                        onChange={this.handleChange}
                        type="text"
                        value={this.state.UltimaTransferencia}
                        required
                      />
                      <label className="labelAlmacen mr-3">Último Ajuste</label>
                      <input
                        className="inputAlmacen mr-4"
                        name="UltimoAjuste"
                        onChange={this.handleChange}
                        type="text"
                        value={this.state.UltimoAjuste}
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
                      to="/almacenes"
                    >
                      Cancelar
                    </Link>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </React.Fragment>
    );
  }
}
export default AlmacenEdit;
