import React from 'react';
import {Link} from 'react-router-dom';


class VehiculosAdd extends React.Component{

    constructor(){
        super()
        this.state={
            Placa:"",
            Modelo:"",
            FechaRevisionTecnica:"PUBLICO",
            FechaSOAT:"",
            EmpresaSOAT:"",
            NumeroSOAT:"",
            Estado:""
        }

    }

    componentDidMount() {
        //setInterval(this.listaClientes,5000);

    }

    handleChangeUnicos = (e) => {
        this.setState({
            [e.target.name]: e.target.value,
        });
        console.log(e.target.name, e.target.value)
    };

    newVehiculo = () => {
        console.log("Registrado")
        fetch('/api/vehiculos/add',{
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
            this.props.history.push('/vehiculos')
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
                                        {/*  */}
                                        {/* Placa y modelo */}
                                        <div className="row form-group col-12">
                                            <label className="col-2" >Placa</label> 
                                            <input required
                                                name="Placa" 
                                                className="empresa_input form-control col-3" 
                                                type="text"
                                                value={this.state.Placa}
                                                onChange={this.handleChangeUnicos}
                                            />
                                            <label className="col-2" >Modelo</label> 
                                            <input required
                                                name="Modelo" 
                                                className="empresa_input form-control col-3" 
                                                type="text"
                                                value={this.state.Modelo}
                                                onChange={this.handleChangeUnicos}
                                            />
                                        </div>
                                        {/* Fechas de Revision y vencimiento de soat */}
                                        <div className="row form-group col-12">
                                            <label className="col-2" >Fecha de Revisión Técnica</label> 
                                            <input required
                                                name="FechaRevisionTecnica" 
                                                className="empresa_input form-control col-3" 
                                                type="date"
                                                value={this.state.FechaRevisionTecnica}
                                                onChange={this.handleChangeUnicos}
                                            />
                                            <label className="col-2" >Fecha SOAT</label> 
                                            <input required
                                                name="FechaSOAT" 
                                                className="empresa_input form-control col-3" 
                                                type="date"
                                                value={this.state.FechaSOAT}
                                                onChange={this.handleChangeUnicos}
                                            />
                                        </div>
                                        {/* Descripcion del Motivo de translado */}
                                        <div className="row form-group col-12">
                                            <label className="col-2" >Empresa Soat</label> 
                                            <input required
                                                name="EmpresaSOAT" 
                                                className="empresa_input form-control col-3" 
                                                type="text"
                                                onChange={this.handleChangeUnicos}
                                                value={this.state.EmpresaSOAT} 
                                            />
                                            <label className="col-2" >Numero Soat</label> 
                                            <input required
                                                name="NumeroSOAT" 
                                                className="empresa_input form-control col-3" 
                                                type="text"
                                                onChange={this.handleChangeUnicos} 
                                                value={this.state.NumeroSOAT} 
                                            />
                                        </div>
                                        <div align="center">
                                            <Link className="btn btn-secondary m-3" to="/vehiculos">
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