import React from "react";
import "react-moment";
import { validarInputsEmpleado } from "./EmpleadoValidator";
import {notificationAdd,notificationError} from './EmpleadosNotify'
import "../styles/Empleados.css";
import EmpleadoForm from './EmpleadoForm'
import PageLoading from "../PageLoading.js";
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-add-property-501white.png";

class AddEmpleados extends React.Component {
  constructor() {
    super();
    this.state = {
      loading: true,
      error: null,
      IdEmpresa: 1,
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
        Correo: ""
      }
    };
    this.newEmpleado = this.newEmpleado.bind(this);
    this.handleChange = this.handleChange.bind(this);
  }

  newEmpleado(e) {
    this.setState({ loading: true, error: null });
    let valido = true
    Object.values(this.state.Errores).forEach(val=>{
      val.length>1 && (valido=false)
    })
    
    if (valido) {
      try {
        notificationAdd()
      fetch("/api/empleados/add", {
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
      this.props.history.push('/empleados')
      } catch (error) {
        this.setState({
          loading: false,
          error: error
        });
      }
    } else {
      notificationError()
    }

    e.preventDefault();
  }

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
  }

  handleSubmitDNI= async (e) => {
    e.preventDefault();
    this.TraerPersonaPorDNI(this.state.DNI);
    
  };

  TraerPersonaPorDNI = async (dni) =>{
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
  };


  render() {
    if (this.state.loading === true) {
      return <PageLoading />;
    }
    return (
      <React.Fragment>
        <Header
          parent_icon={parent_icon_header}
          child_icon={child_icon_header}
          parent="Empleados"
          child="Nuevo"
        />
        <div className="container">
          <div className="row">
            <div className="card cardEmpleados bg-light">
              <div className=" bg-dark text-white text-center card-header">Nuevo Empleado</div>
              <div className="card-content">
                {/*formulario de empleado*/}
                <EmpleadoForm 
                  onChange={this.handleChange}
                  onSubmit={this.newEmpleado}
                  onSubmitDNI={this.handleSubmitDNI}
                  state={this.state}
                />
              </div>
            </div>
          </div>
        </div>
      </React.Fragment>
    );
  }
}

export default AddEmpleados;
