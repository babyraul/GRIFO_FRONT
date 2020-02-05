import React from 'react';
import VehiculosForm from './VehiculosForm.js';
import {Link} from 'react-router-dom';

class VehiculosEditPorEmpresa extends React.Component{

    constructor(){
        super()
        this.state={
            IdVehiculo:"",
            Placa:"",
            Modelo:"",
            FechaRevisionTecnica:"",
            FechaSOAT:"",
            EmpresaSOAT:"",
            NumeroSOAT:"",
            Estado:""
        }
        this.getVehiculoById = this.getVehiculoById.bind(this)
    }

    componentDidMount() {
        const IdVehiculo = this.props.match.params.IdVehiculo;
        this.getVehiculoById(IdVehiculo);
        //setInterval(this.listaClientes,5000);
    }

    getVehiculoById = async(IdVehiculo) => {
        fetch(`/api/vehiculos/getById/${IdVehiculo}`)
        .then(res => res.json())
        .then(async data => {
          this.setState({
            IdVehiculo:data.Vehiculo[0].IdVehiculo,
            Placa:data.Vehiculo[0].Placa,
            Modelo:data.Vehiculo[0].Modelo,
            FechaRevisionTecnica:data.Vehiculo[0].FechaRevisionTecnica,
            FechaSOAT:data.Vehiculo[0].FechaSOAT,
            EmpresaSOAT:data.Vehiculo[0].EmpresaSOAT,
            NumeroSOAT:data.Vehiculo[0].NumeroSOAT,
          })
        });

    }

    handleChangeUnicos = (e) => {
        this.setState({
            [e.target.name]: e.target.value,
        });
        console.log(e.target.name, e.target.value)
    };

    EditVehiculo = () => {
        fetch(`/api/vehiculos/edit/${this.state.IdVehiculo}`,{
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
            this.props.history.push('/empresas/vehiculos')
    }

    RemoveVehiculo = () => {
        this.setState({ loading: true, error: null });
        try {
            fetch(`/api/vehiculos/delete/${this.state.IdVehiculo}`,{
                method:"DELETE",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            })
        } catch (error) {
            this.setState({
                loading: false,
                error: error
            });
        }
        this.props.history.push('/empresas/vehiculos')
    }

    render(){
        return(
            <React.Fragment>
                <div className="container text-right">
                    <div className="row justify-content-md-center">
                        <div className="col col-lg-12"  >
                            <div className="card cardEmpresas bg-light ">
                                <div className=" bg-dark text-white text-center card-header">
                                    Vehículos para Traslado 
                                    <button 
                                        className="btn btn-outline-warning"
                                        onClick={this.RemoveVehiculo}>
                                        <i className="fas fa-trash-alt"></i>
                                    </button>
                                </div>{/* Dinamico la Serie y número correlativo */}

                                <div className="card-body">
                                    <form onSubmit={this.EditVehiculo}>
                                    <VehiculosForm
                                        state={this.state}
                                        handleChangeUnicos={this.handleChangeUnicos}
                                    />
                                    <div align="center">
                                        <Link className="btn btn-secondary m-3" to="/empresas/vehiculos">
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

export default VehiculosEditPorEmpresa;