import React from "react";
import "react-moment";
import moment from "moment";
import {notificationSuccess,notificationError} from './EmpleadosNotify'
import { validarInputsEmpleado } from "./EmpleadoValidator";
import {CambiarEstadoEmpleado} from './EstadoEmpleados';
import EmpleadoForm from './EmpleadoForm'
import PageLoading from '../PageLoading.js';
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-add-property-501white.png";
import cheerio from "cheerio";
import { BotonCancelar } from "../Plantillas/Botones";

class EditarEmpleado extends React.Component {
  constructor() {
    super();
    this.state = {
      loading: true,
      error: null,
      IdEmpleado: "",
      Nombres: "",
      Apellidos: "",
      DNI: "",
      Telefono: "",
      Celular: "",
      FechaIngreso: "",
      Estado: "",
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
      }
      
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
    this.setState({ loading: true, error: null });
    //console.log(IdEmpleado);
    try {
      fetch(`/api/empleados/edit/${IdEmpleado}`)
      .then(res => res.json())
      .then(data => {
        this.setState({
          loading:false,
          IdEmpleado: data[0].IdEmpleado,
          Nombres: data[0].Nombres,
          Apellidos: data[0].Apellidos,
          DNI: data[0].DNI,
          Telefono: data[0].Telefono,
          Celular: data[0].Celular,
          Correo: data[0].Correo,
          Direccion: data[0].Direccion,
          FechaIngreso: this.fecha(data[0].FechaIngreso),
          Estado: data[0].Estado
        });
      });
    } catch (error) {
      this.setState({
        loading: false,
        error: error,
      });
    }
    
  }

  handleChange(e) {
    const { name, value } = e.target;

      this.setState({
        [name]: value
      });

    let Errores = this.state.Errores;

    //mensajes de validacion
    validarInputsEmpleado(Errores, name, value);

    this.setState({ Errores, [name]: value });
    //console.log({ Errores, [name]: value })
  }



  editEmpleado(e) {
    let valido = true
    Object.values(this.state.Errores).forEach(val=>{
      val.length>1 && (valido=false)
    })
    //si esta ok, muestra mensaje y edita
    if (valido) {
      try {
        notificationSuccess()
      fetch(`/api/empleados/edit/${this.state.IdEmpleado}`, {
        method: "PUT",
        body: JSON.stringify({
          Nombres: this.state.Nombres,
          Apellidos: this.state.Apellidos,
          DNI: this.state.DNI,
          Telefono: this.state.Telefono,
          Celular: this.state.Celular,
          FechaIngreso: this.state.FechaIngreso,
          Correo: this.state.Correo,
          Direccion: this.state.Direccion
        }),
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json"
        }
      })
        .then(res => res.json())
        .then(data => console.log(data))
        .catch(err => console.log(err));
        this.props.history.push('/empleados')
      } catch (error) {
        this.setState({
          loading: false,
          error: error,
        });
      }
        
    } else {
      //notificacion de error
      notificationError()
    }

    e.preventDefault();
    
  }

  fecha(FechaIngreso) {
    return moment(FechaIngreso).format("YYYY-MM-DD");
  }

  handleSubmitDNI= async (e) => {
    e.preventDefault();
    this.TraerPersonaPorDNI(this.state.DNI);
  };

  /*TraerPersonaPorDNI = async (dni) =>{
    try {
        const prefijo=`https://cors-anywhere.herokuapp.com/`
        const response = await fetch(`${prefijo}http://aplicaciones007.jne.gob.pe/srop_publico/Consulta/Afiliado/GetNombresCiudadano?DNI=${dni}`,{mode: 'cors'});
        const persona = await response.text();
        const partes = persona.split("|");
        const nombres = partes[2].split(" ");
        this.setState({
            Apellidos:`${partes[0]} ${partes[1]}`,
            Nombres:`${nombres[0]} ${nombres[1]}`
        });

    }catch(error){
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

  render() {
    if(this.state.loading === true){
      return <PageLoading/>;
    }
    return (
      <React.Fragment>
            <div className="">
              <div className="ml-4 mt-4">
                  <BotonCancelar to="/empleados"/>
              </div>
            {/*CambiarEstadoEmpleado(
                  this.state.Estado,
                  this.state.IdEmpleado,
                  this.state.Nombres,
                  this.state.Apellidos,
                  this.props.history
            )*/}
            </div>
              {/*formulario de empleado*/}
              <EmpleadoForm 
                onChange={this.handleChange}
                onSubmit={this.editEmpleado}
                onSubmitDNI={this.handleSubmitDNI}
                state={this.state}
                volver="/empleados"
                CambiarEstadoEmpleado={CambiarEstadoEmpleado(
                  this.state.Estado,
                  this.state.IdEmpleado,
                  this.state.Nombres,
                  this.state.Apellidos,
                  this.props.history,
                  "/empleados"
                )}
              />
              {/*botones de cambio de estado*/}
      </React.Fragment>
    );
  }
}

export default EditarEmpleado;
