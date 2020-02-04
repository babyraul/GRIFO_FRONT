import React from 'react';
import TransportistasForm from './TransportistasForm.js';
import {Link} from 'react-router-dom';

class TransportistasEdit extends React.Component{

    constructor(){
        super()
        this.state={
            IdTransportista:"",
            Empleado:"",
            Categoria:"",
            NumeroLicencia:"",
            Estado:"",
            DNI:"",
            Celular:""
        }
        this.getTransportistaById = this.getTransportistaById.bind(this)
    }

    componentDidMount() {
        const IdTransportista = this.props.match.params.IdTransportista;
        this.getTransportistaById(IdTransportista);
        //setInterval(this.listaClientes,5000);
    }

    getTransportistaById = async(IdTransportista) => {
        fetch(`/api/transportistas/getById/${IdTransportista}`)
        .then(res => res.json())
        .then(async data => {
          this.setState({
            IdTransportista:data.Transportista[0].IdTransportista,
            Empleado:data.Transportista[0].Empleado,
            Categoria:data.Transportista[0].Categoria,
            NumeroLicencia:data.Transportista[0].NumeroLicencia,
            Estado:data.Transportista[0].Estado,
            DNI:data.Transportista[0].DNI,
            Celular:data.Transportista[0].Celular
          })
          console.log(data)
        });

    }

    handleChangeUnicos = (e) => {
        this.setState({
            [e.target.name]: e.target.value,
        });
        console.log(e.target.name, e.target.value)
    };

    EditTransportista = () => {
        fetch(`/api/transportistas/edit/${this.state.IdTransportista}`,{
                method:'PUT',
                body:JSON.stringify({
                    Empleado:this.state.Empleado,
                    Categoria:this.state.Categoria,
                    NumeroLicencia:this.state.NumeroLicencia,
                    Estado:this.state.Estado,
                    DNI:this.state.DNI,
                    Celular:this.state.Celular
                }),
                headers:{
                    'Accept':'application/json',
                    'Content-Type':'application/json'
                }
            })
            .then(res => res.json())
            .then(data => console.log(data))
            .catch(err => console.log(err));
            this.props.history.push('/transportistas')
    }

    render(){
        return(
            <React.Fragment>
                <div className="container text-right">
                    <div className="row justify-content-md-center">
                        <div className="col col-lg-12"  >
                            <div className="card cardEmpresas bg-light ">
                                <div className=" bg-dark text-white text-center card-header">Transportistas</div>{/* Dinamico la Serie y número correlativo */}

                                <div className="card-body">
                                    <form onSubmit={this.EditTransportista}>
                                    <TransportistasForm
                                        state={this.state}
                                        handleChangeUnicos={this.handleChangeUnicos}
                                    />
                                    <div align="center">
                                        <Link className="btn btn-secondary m-3" to="/transportistas">
                                            Volver
                                        </Link>
                                        <button className="btn btn-primary" type="submit">Guardar <i className="ml-1 fa fa-save"></i></button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

export default TransportistasEdit;