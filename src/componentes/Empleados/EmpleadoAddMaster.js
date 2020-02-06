import React from "react";
import "react-moment";
import { validarInputsEmpleado } from "./EmpleadoValidator";
import { notificationAdd, notificationError } from "./EmpleadosNotify";
import "../styles/Empleados.css";
import EmpleadoForm from "./EmpleadoForm";
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-add-property-501white.png";
import cheerio from "cheerio";
import { BotonCancelar } from "../Plantillas/Botones";

class EmpleadoAddMaster extends React.Component {
  constructor() {
    super();
    this.state = {
      loading: true,
      error: null,
      IdEmpresa: "",
      Nombres: "",
      Apellidos: "",
      DNI: "",
      Telefono: "",
      Celular: "",
      FechaIngreso: "",
      Correo: "",
      Direccion: "",
      Errores: {
        DNI: "",
        Nombres: "",
        Apellidos: "",
        Telefono: "",
        Celular: "",
        Correo: "",
        FechaIngreso:""
      },
      dataEmpresas: []
    };
    this.newEmpleado = this.newEmpleado.bind(this);
    this.handleChange = this.handleChange.bind(this);
    this.getEmpresas = this.getEmpresas.bind(this);
  }

  componentDidMount() {
    this.getEmpresas();
  }

  getEmpresas = async () => {
    this.setState({ loading: true, error: null });
    try {
      const response = await fetch("/api/empresas");
      const data = await response.json();
      const empresas = data.empresas.filter(act => {
        return act.Estado == "Activo";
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
    e.preventDefault();
    const { name, value } = e.target;
    this.setState({
      [name]: value
    });

    let Errores = this.state.Errores;

    //mensajes de validacion
    validarInputsEmpleado(Errores, name, value);

    this.setState({ Errores, [name]: value });
    //console.log(this.state);
  }

  handleSubmitDNI = async e => {
    e.preventDefault();
    this.TraerPersonaPorDNI(this.state.DNI);
  };

  /*TraerPersonaPorDNI = async dni => {
    try {
      const prefijo = `https://cors-anywhere.herokuapp.com/`;
      const response = await fetch(
        `${prefijo}http://aplicaciones007.jne.gob.pe/srop_publico/Consulta/Afiliado/GetNombresCiudadano?DNI=${dni}`,
        { mode: "cors" }
      );
      const persona = await response.text();
      const partes = persona.split("|");
      const nombres = partes[2].split(" ");
      this.setState({
        Apellidos: `${partes[0]} ${partes[1]}`,
        Nombres: `${nombres[0]} ${nombres[1]}`
      });
    } catch (error) {
      console.log(`Error --- >${error}`);
    }
  };*/
  TraerPersonaPorDNI = async (dni) => {
    try {
        const prefijo = `https://cors-anywhere.herokuapp.com/`
        const response = await fetch(`${prefijo}https://eldni.com/buscar-por-dni?dni=${dni}`);
        const html = await response.text();

        const $ = cheerio.load(html);
        var vNombre = $('[class="table table-striped"] tr:last-child td:nth-last-child(3)')
            .text()
            .trim();
        var vPaterno = $('[class="table table-striped"] tr:last-child td:nth-last-child(2)')
            .text()
            .trim();
        var vMaterno = $('[class="table table-striped"] tr:last-child td:nth-last-child(1)')
            .text()
            .trim();

        const nombres = vNombre.split(" ");

        this.setState({
          Apellidos:`${vPaterno} ${vMaterno}`,
          Nombres:`${nombres[0]} ${nombres[1]}`
        });

    } catch (error) {
        console.log(`Error --- >${error}`);
    }
  };

  EmpresaChange = e => {
    this.setState({ IdEmpresa: e.target.value });
    //console.log(e.target.value);
  };

  newEmpleado(e) {
    this.setState({ loading: true, error: null });
    let valido = true;
    Object.values(this.state.Errores).forEach(val => {
      val.length > 1 && (valido = false);
    });

    if (valido) {
      try {
        notificationAdd();
        fetch("/api/empleados/masterAddEmpleado", {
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
        this.props.history.push("/empleados/master");
      } catch (error) {
        this.setState({
          loading: false,
          error: error
        });
      }
    } else {
      notificationError();
    }

    e.preventDefault();
  }

  render() {
    return (
      <React.Fragment>
          <div className="ml-4 mt-4">
            <BotonCancelar to="/empleados/master"/>
          </div>
          {/*formulario de empleado*/}
          <EmpleadoForm
            onChange={this.handleChange}
            onSubmit={this.newEmpleado}
            onSubmitDNI={this.handleSubmitDNI}
            state={this.state}
            volver="/empleados/master"
            Empresa={
              <div className="EmpleadoDocumento">
                <label className="ml-4">Empresa</label>
                <div className="input__EmpleadoDiv">
                  <select
                      required
                      className="input__linea"
                      aria-haspopup="true"
                      name="empresa"
                      value={this.state.IdEmpresa}
                      onChange={this.EmpresaChange}
                  >
                      <option value="">--Seleccionar Empresa--</option>
                      {this.state.dataEmpresas.map(empresa => {
                        return (
                          <option key={empresa.ID} value={empresa.ID}>
                            {empresa.RazonSocial}
                          </option>
                        );
                      })}
                  </select>
                </div>
              </div>
            }
            />
      </React.Fragment>
    );
  }
}

export default EmpleadoAddMaster;