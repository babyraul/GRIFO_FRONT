import React from 'react';
import TransportistasForm from './TransportistasForm.js';
import {Link} from 'react-router-dom';

class TransportistasEditPorEmpresa extends React.Component{

    constructor(){
        super()
        this.state={
            IdTransportista:"",
            Placa:"",
            Modelo:"",
            FechaRevisionTecnica:"",
            FechaSOAT:"",
            EmpresaSOAT:"",
            NumeroSOAT:"",
            Estado:""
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
            Placa:data.Transportista[0].Placa,
            Modelo:data.Transportista[0].Modelo,
            FechaRevisionTecnica:data.Transportista[0].FechaRevisionTecnica,
            FechaSOAT:data.Transportista[0].FechaSOAT,
            EmpresaSOAT:data.Transportista[0].EmpresaSOAT,
            NumeroSOAT:data.Transportista[0].NumeroSOAT,
          })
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
                    Placa: this.state.Placa,
                    Modelo: this.state.Modelo,
                    FechaRevisionTecnica: this.state.FechaRevisionTecnica,
                    FechaSOAT:this.state.FechaSOAT,
                    EmpresaSOAT:this.state.EmpresaSOAT,
                    NumeroSOAT:this.state.NumeroSOAT
                }),
                headers:{
                    'Accept':'application/json',
                    'Content-Type':'application/json'
                }
            })
            .then(res => res.json())
            .then(data => console.log(data))
            .catch(err => console.log(err));
            this.props.history.push('/empresas/transportistas')
    }

    render(){
        return(
            <React.Fragment>
                <div className="container text-right">
                    <div className="row justify-content-md-center">
                        <div className="col col-lg-12"  >
                            <div className="card cardEmpresas bg-light ">
                                <div className=" bg-dark text-white text-center card-header">Vehículos para Traslado</div>{/* Dinamico la Serie y número correlativo */}

                                <div className="card-body">
                                    <form onSubmit={this.EditTransportista}>
                                    <TransportistasForm
                                        state={this.state}
                                        handleChangeUnicos={this.handleChangeUnicos}
                                    />
                                    <div align="center">
                                        <Link className="btn btn-secondary m-3" to="/empresas/transportistas">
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

export default TransportistasEditPorEmpresa;