import React from 'react';
import VehiculosForm from './VehiculosForm.js';
import {Link} from 'react-router-dom';

class VehiculosAdd extends React.Component{

    constructor(){
        super()
        this.state={
            IdEmpresa:'',
            Placa:"",
            Modelo:"",
            FechaRevisionTecnica:"PUBLICO",
            FechaSOAT:"",
            EmpresaSOAT:"",
            NumeroSOAT:"",
            Estado:""
        }
        this.newVehiculo = this.newVehiculo.bind(this)
    }

    componentDidMount() {
        //setInterval(this.listaClientes,5000);
        const IdEmpresa = this.props.match.params.IdEmpresa;
        this.setState({
            IdEmpresa: IdEmpresa
        })
    }

    handleChangeUnicos = (e) => {
        this.setState({
            [e.target.name]: e.target.value,
        });
        console.log(e.target.name, e.target.value)
    };

    newVehiculo = () => {
        try{
        console.log("Registrado")
        fetch(`/api/vehiculos/addPorEmpresa/${this.state.IdEmpresa}`,{
                method:'POST',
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
            this.props.history.push(`/empresas/vehiculos/`)
        } catch (error) {
            this.setState({
              loading: false,
              error: error
            });
          }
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
                                    <form onSubmit={this.newVehiculo}>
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

export default VehiculosAdd;