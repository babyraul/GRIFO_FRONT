import React from "react";
import "react-moment";
import moment from "moment";
import {notificationSuccess,notificationError} from './EmpleadosNotify'
import { validarInputsEmpleado } from "./EmpleadoValidator";
import {CambiarEstadoEmpleado} from './EstadoEmpleados';
import EmpleadoForm from './EmpleadoForm'

class EditarEmpleado extends React.Component {
  constructor() {
    super();
    this.state = {
      IdEmpleado: "",
      IdEmpresa: "",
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
        Correo: ""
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
    console.log(IdEmpleado);
    fetch(`/api/empleados/edit/${IdEmpleado}`)
      .then(res => res.json())
      .then(data => {
        console.log(data[0]);
        this.setState({
          IdEmpleado: data[0].IdEmpleado,
          IdEmpresa: data[0].IdEmpresa,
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
    return (
      <React.Fragment>
      <div className="container">
        <div className="row">
          <div className="card cardEmpleados bg-light">
            <div className=" bg-dark text-white text-center card-header">Editar Empleado</div>
            <div className="card-content">
              {/*formulario de empleado*/}
              <EmpleadoForm 
                onChange={this.handleChange}
                onSubmit={this.editEmpleado}
                onSubmitDNI={this.handleSubmitDNI}
                state={this.state}
              />
              {/*botones de cambio de estado*/}
              {CambiarEstadoEmpleado(
                  this.state.Estado,
                  this.state.IdEmpleado,
                  this.state.Nombres,
                  this.state.Apellidos,
                  this.props.history
                )}
            </div>
          </div>
        </div>
      </div>
      </React.Fragment>
    );
  }
}

export default EditarEmpleado;
