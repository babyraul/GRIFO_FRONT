import React from 'react';

import LinkButton from "../../componentes/LinkButton";
import {Link} from 'react-router-dom';
import PageLoading from '../PageLoading.js';
import TransportistasDeEmpresaList from '../Transportistas/TransportistasDeEmpresaList.js'
import { BotonGuardarLetras,BotonAdd, BotonCancelar } from "../Plantillas/Botones";

class Transportistas extends React.Component{

    constructor(){
        super()
        this.state={
            Estado:'activo',
            checkEstado:true,
            mostrarButtonAdd:true,
            dataTransportistas: {
                Transportistas:[]
            },
            IdEmpresa:'',
            dataEmpresas: [],
            loading: true,
            error:null,
        }

    }
    
    componentDidMount = async() =>{
        await Promise.all([
            await this.getEmpresas()
        ]).then(()=>this.obtenerTransportistas(0))
        
        // this.intervalo=setInterval(this.obtenerTransportistas,1000)

    } 

    componentWillUnmount(){
        clearInterval(this.intervalo)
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
    };
    

    obtenerTransportistas = async (IdEmpresa) =>{
        this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/transportistas/porEmpresa/${IdEmpresa}`);
            const data = await response.json();
            this.setState({
                loading: false,
                dataTransportistas: data
            })
            // console.log(data)
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }
    EstadoChange = (e) => {
        this.setState({
            Estado: e.target.value
        });
    }
    EmpresaChange = async(e) => {
        // console.log(e.target.value)
        if(e.target.value != "Seleccionar Empresa"){
            this.setState({
                mostrarButtonAdd: false,
                [e.target.name]: e.target.value,
            })
            await this.obtenerTransportistas(e.target.value);
        } else {
            this.setState({
                mostrarButtonAdd: true,
            })
            await this.obtenerTransportistas(0);
        }
    }
    EstadoChange = (e) => {
        if(this.state.Estado == 'activo'){
            this.setState({
                Estado: 'inactivo',
                checkEstado: false
            });
        } else if (this.state.Estado == 'inactivo'){
            this.setState({
                Estado: 'activo',
                checkEstado: true
            });
        }
       
    }

    render(){
        // if(this.state.loading === true && this.state.dataTransportistas=== undefined){
        //     return <PageLoading/>;
        // }


        // if(this.state.dataTransportistas.Transportistas.length == 0){
        //     return (
        //         <div>
        //             <h4>No se encontraron registros...</h4>
        //             <Link className="btn btn-primary" to= "/transportistas/add">Crear Nuevo Transportistas</Link>
        //         </div>
        //     );
        // }else{
            const transportistasFiltrados = this.state.dataTransportistas.Transportistas.filter((transportista) => {
                return transportista.Estado.includes(this.state.Estado)
            })
            
            if(this.state.dataTransportistas.error){
                return `Error: ${this.state.error.message}`;
            }
            return(
                <React.Fragment>
                    <div className="ml-4 mt-4">
                        <BotonCancelar to="/empresas"/>
                    </div>
                            <form className="d-flex justify-content-center">
                                <div className="almacenForm">
                                    <div className="almacenDiv">
                                        <b className="labelAlmacen mr-3">Empresa</b>
                                        <div className="input__Almacen">
                                            <select
                                                required
                                                className="input__linea"
                                                aria-haspopup="true"
                                                name="IdEmpresa"
                                                value={this.state.buscarEmpresa}
                                                onChange={this.EmpresaChange}
                                            >
                                                <option>Seleccionar Empresa</option>
                                                {this.state.dataEmpresas.map(empresa => {
                                                return (
                                                    <option
                                                    key={empresa.ID}
                                                    value={empresa.ID}
                                                    >
                                                    {empresa.RazonSocial}
                                                    </option>
                                                );
                                                })}
                                            </select>
                                            <div align ="right" className="mr-4 mb-2"  >
                                                {/* <label>FALTA SELECCIONAR LA EMPRESA Y QUE SEAN ACTIVOS (PARECIDO A EMPLEADOS - REVISAR SI ES NECESARIO CAMBIAR EL BACK Y EN LUGAR DE MANDARLO DEL USER, MANDARLO DEL SELECCIONADO  )</label> */}
                                                {/* <LinkButton hidden={this.state.mostrarButtonAdd} title="Nuevo Transportista" className="btn btn-outline-primary ml-1 mr-1" state={this.state} to={`/transportistas/addPorEmpresa/${this.state.IdEmpresa}`}><i className="ml-1 fa fa-plus-square" ></i></LinkButton> */}
                                                <BotonAdd
                                                    hidden={this.state.mostrarButtonAdd} title="Nuevo Transportista" className="" state={this.state} to={`/transportistas/addPorEmpresa/${this.state.IdEmpresa}`}
                                                />
                                                {/* <button title="Guardar PDF" className="btn btn-outline-danger ml-1 mr-1" onClick={this.handleSavePDF}> <i className="fas fa-file-pdf" ></i></button> */}
                                            </div>
                                        </div>
                                        <div className="almacenDiv">
                                            <b>Activos</b>
                                            <div className="input__Almacen">
                                                <label className="checkbox-toggle">
                                                    <div className="toggle">
                                                        <input
                                                        type="checkbox"
                                                        name="Estado"
                                                        className="toggle-state"
                                                        onChange={this.EstadoChange}
                                                        defaultChecked={this.state.Estado}
                                                        />
                                                        <div className="toggle-inner">
                                                        <div className="indicator"/>
                                                        </div>
                                                        <div className="active-bg"/>
                                                    </div>
                                                </label>
                                        </div>
                                </div>
                                    </div>
                                    <TransportistasDeEmpresaList
                                        state = {this.state}
                                        transportistasFiltrados = {transportistasFiltrados}
                                    />
                                </div>
                            </form>
                                {/* <div align ="right" >
                                    <label>Estado de Transportistas</label>
                                        <select onChange={this.EstadoChange} className="btn btn-outline-dark dropdown-toggle m-5" aria-haspopup="true" aria-expanded="false">
                                            <option value="activo">Activos</option>
                                            <option value="inactivo">Inactivos</option>
                                        </select>
                                    </div> */}
                </React.Fragment>
            )
        }
    // }

}

export default Transportistas;