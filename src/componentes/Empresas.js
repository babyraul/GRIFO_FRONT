import React from 'react';
import './styles/tabla.css';

//componentes
import EmpresasTablaList from './empresasComponentes/EmpresasTablaList.js';
//Header
import Header from "../componentes/Header";
import parent_icon_header from "../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../componentes/images/icons8-clipboard-52.png";

import {Link} from 'react-router-dom';
import PageLoading from './PageLoading.js';

class Empresas extends React.Component{

    constructor(){
        super()
        this.state={
            Activo:'Activo',
            EstRetenedor:"",
            EstPercepcion:"",
            ID:'',
            buscar:"",
            data: {
                empresas:[]
            },
            loading: true,
            error:null,

            statusModal: false,
        }
        this.obtenerEmpresas=this.obtenerEmpresas.bind(this)
        this.handleChange=this.handleChange.bind(this)
        this.EstadoEmpresa = this.EstadoEmpresa.bind(this)
        this.handleOnCloseModal = this.handleOnCloseModal.bind(this);
        this.handleOnClick = this.handleOnClick.bind(this);
        this.handleKeyUp = this.handleKeyUp.bind(this);

    }

    componentDidMount(){
        this.obtenerEmpresas()
        this.intervalo = setInterval(this.obtenerEmpresas,5000);
    } 
    componentWillUnmount(){
        clearInterval(this.intervalo);
    }

    obtenerEmpresas = async () =>{
        this.setState({loading:true, error:null})
        try {
            const response = await fetch('/api/empresas');
            const data = await response.json();
            this.setState({
                loading: false,
                data: data
            })
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    DarBajaEmpresa(IdEmpresa,RazonSocial){
        if (window.confirm(`¿Dar de Baja a: ${RazonSocial}?`)) {
            fetch(`/api/empresas/BajaEmpresa/${IdEmpresa}`)
            this.props.history.push('/empresas');
        } 
    }

    DarAltaEmpresa(IdEmpresa,RazonSocial){
        if (window.confirm(`¿Activar a: ${RazonSocial}?`)) {
            fetch(`/api/empresas/AltaEmpresa/${IdEmpresa}`)
            this.props.history.push('/empresas');
        }
    }

    EstadoEmpresa(Estado,IdEmpresa,RazonSocial){
        if (Estado === 'Activo'){
            return(
                <React.Fragment>
                <button className="badge badge-light" onClick={()=>
                    this.DarBajaEmpresa(IdEmpresa,
                    RazonSocial)}>Baja
                </button>
                </React.Fragment>
            )
        }else{
            return(
                <React.Fragment>
                    <button className="badge badge-light" onClick={()=>
                        this.DarAltaEmpresa(IdEmpresa,
                            RazonSocial)}>Activar
                    </button>
                </React.Fragment>
            )
        }
        //console.log(Estado,IdEmpresa,RazonSocial)

    }

    handleOnCloseModal() {
        this.setState({
          statusModal: false
        });
      }
      handleOnClick(IdEmpresa) {
        return () => {
          this.setState({
            statusModal: true,
            ID: IdEmpresa
          })
          console.log(IdEmpresa)
        };
      }
      handleKeyUp(event) {
        if (event.key === "Escape") {
          this.setState({
            statusModal: false
          });
        }
      }

    handleChange = (e) => {
        this.setState({
            buscar: e.target.value
        });
    }
    EstadoChange = (e) => {
        this.setState({
            Activo: e.target.value
        });
    }
    RetenedorChange = (e) => {
        this.setState({
            EstRetenedor: e.target.value
        });
    }
    PercepcionChange = (e) => {
        this.setState({
            EstPercepcion: e.target.value
        });
    }

    render(){

        if(this.state.loading === true && this.state.data=== undefined){
            return <PageLoading/>;
        }


        if(this.state.data.empresas.length === 0){
            return (
                <div>
                    <h4>No se encontraron registros...</h4>
                    <Link className="btn btn-primary" to= "/empresas/add">Crear Nuevo Empresa</Link>
                </div>
            );
        }else{
            
            const empresasFiltradas = this.state.data.empresas.filter((empresa) => {
                return empresa.Ruc.concat(empresa.RazonSocial).concat(empresa.NombreComercial).includes(this.state.buscar.toLowerCase()) 
                && empresa.Estado.includes(this.state.Activo)
                && empresa.Percepcion.includes(this.state.EstPercepcion)
                && empresa.Retenedor.includes(this.state.EstRetenedor)
            })
            
            if(this.state.data.error){
                return `Error: ${this.state.error.message}`;
            }

            return(
                <React.Fragment>
                    <Header
                        parent_icon={parent_icon_header}
                        child_icon={child_icon_header}
                        parent="Empresas"
                        child="Lista"
                    />
                <div className="p-5" >
                    <div  className="row justify-content-md-center">
                        <div className="col s8" >
                            <form>
                                {/* <input id="buscar" type="text" placeholder="Buscar" value={this.state.buscar}
                                        onChange={this.handleChange}/> */}
                                <Link className="btn btn-primary m-3" to= "/empresas/add">Nueva Empresa <i className="ml-1 fa fa-plus" title="Nueva Empresa"></i></Link>
                                <Link className="btn btn-primary m-3" to= "/empresas/precios">Precios <i className="ml-1 fa fa-plus" title="Precios"></i></Link>
                                
                                {/* <label className="m-3"> Retenedor: </label>
                                <select onChange={this.RetenedorChange} className="btn btn-outline-dark dropdown-toggle m-3" aria-haspopup="true" aria-expanded="false">
                                    <option value="" defaultValue>Seleccionar</option>
                                    <option value="Activo">Activo</option>
                                    <option value="Inactivo">Inactivo</option>
                                </select>

                                <label className="m-3"> Percepcion: </label>
                                <select onChange={this.PercepcionChange} className="btn btn-outline-dark dropdown-toggle m-3" aria-haspopup="true" aria-expanded="false">
                                    <option value="" defaultValue>Seleccionar</option>
                                    <option value="Activo">Activo</option>
                                    <option value="Inactivo">Inactivo</option>
                                </select> */}
                                
                            </form>
                            <br></br>
                            <EmpresasTablaList 
                                ID = {this.state.ID}
                                empresasFiltradas = {empresasFiltradas}
                                EstadoEmpresa = {this.EstadoEmpresa}
                                statusModal={this.state.statusModal}
                                handleOnCloseModal = {this.handleOnCloseModal}
                                handleOnClick = {this.handleOnClick}
                                handleKeyUp = {this.handleKeyUp}
                            />
                            
                            <div align ="right" >
                                <label>Estado de Empresa</label>
                                    <select onChange={this.EstadoChange} className="btn btn-outline-dark dropdown-toggle m-5" aria-haspopup="true" aria-expanded="false">
                                        <option value="Activo">Activos</option>
                                        <option value="Inactivo">Inactivos</option>
                                    </select>
                            </div>
                        </div>
                    </div>
                </div>
                </React.Fragment>
            )
        }
    }

}

export default Empresas;