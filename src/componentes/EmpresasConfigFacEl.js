import React from 'react';
import "react-moment";
import {Link} from 'react-router-dom';
import { notificationAdd,notificationError } from './empresasComponentes/EmpresasNotify.js'
import PageLoading from './PageLoading.js';
import './styles/tabla.css';


class ConfigFacElectronica extends React.Component{
    constructor(){
        super()
        this.state={
            IdEmpresa:'',
            NombreCtaCorreoFacturacion:'',
            ClaveCtaCorreoFacturacion:'',
            ServidorSaliente:'',
            Puerto:'',

            ConfigFactElectronica: {
                ConfigFactElectronica:[]
            },

            loading: true,
            error:null,
            type: 'password',
        }
        this.obtenerEmpresaCtaFact=this.obtenerEmpresaCtaFact.bind(this)
        this.editEmpresa=this.editEmpresa.bind(this)
        this.showHide = this.showHide.bind(this);
    }

    componentDidMount = () => {
        this.setState({
            IdEmpresa: this.props.match.params.id
        })
        this.obtenerEmpresaCtaFact(this.props.match.params.id)
        //this.intervalo = setInterval(this.obtenerEmpresaCtaFact,5000);
    }

    // componentWillUnmount = () => {
    //     clearInterval(this.intervalo);
    // }

    obtenerEmpresaCtaFact = async(IdEmpresa) => {
        this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/configFactElectronica/configFacElEmpresa/${IdEmpresa}`);
            const data = await response.json();
            this.setState({
                loading: false,
                NombreCtaCorreoFacturacion:data[0].NombreCtaCorreoFacturacion,
                ClaveCtaCorreoFacturacion:data[0].ClaveCtaCorreoFacturacion,
                ServidorSaliente:data[0].ServidorSaliente,
                Puerto:data[0].Puerto,
            })
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }
    editEmpresa = (e)=>{
        fetch(`/api/configFactElectronica/configFacElEmpresa/editEmpresa/${this.state.IdEmpresa}`,{
            method:'PUT',
            body: JSON.stringify({
                NombreCtaCorreoFacturacion:this.state.NombreCtaCorreoFacturacion,
                ClaveCtaCorreoFacturacion:this.state.ClaveCtaCorreoFacturacion,
                ServidorSaliente:this.state.ServidorSaliente,
                Puerto:this.state.Puerto,                
            }),
            headers: {
              'Accept': 'application/json',
              'Content-Type': 'application/json'
            }
        })
        .then(res => res.json())
        .then(data => console.log(data))
        .catch(err => console.log(err))
        e.preventDefault()
        //this.props.history.push('/empresas');
    }

    handleChange = (event)=>{
        const {name,value}= event.target
        this.setState({
            [name]:value
        })
    }

    showHide(e){
        e.preventDefault();
        e.stopPropagation();
        this.setState({
            type: this.state.type === 'text' ? 'password' : 'text'
        })  
  }

    render = () => {

        // if(this.state.loading === true && this.state.ConfigFactElectronica === undefined){
        //    return <PageLoading/>;
        // }

        // if(this.state.ConfigFactElectronica.ConfigFactElectronica.length === 0){
        //     return (
        //         <div>
        //             <h4>No se encontraron registros...</h4>
        //             <Link className="btn btn-primary" to= "/empresas/add">Crear Nuevo Empresa</Link>
        //         </div>
        //     );
        // }else{        
        //     if(this.state.ConfigFactElectronica.error){
        //         return `Error: ${this.state.error.message}`;
        //     }
            return(
                <div className="container text-right">
                    <div className="row justify-content-md-center">
                        <div className="col col-lg-12"  >
                            <div className="card cardEmpresas bg-light ">
                                <div className=" bg-dark text-white text-center card-header">Configuración Facturación Electrónica </div>
                                <div className="card-body">
                                    <form>
                                        <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
                                            <li className="nav-item">
                                                <a className="nav-link active" id="pills-home-tab" data-toggle="pill" href="#pills-home" role="tab" aria-controls="pills-home" aria-selected="false">Cuenta y Servidor</a>
                                            </li>
                                            <li className="nav-item">
                                                <a className="nav-link" id="pills-profile-tab" data-toggle="pill" href="#pills-profile" role="tab" aria-controls="pills-profile" aria-selected="false">Sol - Ose</a>
                                            </li>
                                        </ul>

                                        <div className="tab-content" id="pills-tabContent">

                                            {/* ################################  Datos Generales ################################### */}
                                            <div className="tab-pane fade show active" id="pills-home" role="tabpanel" aria-labelledby="pills-home-tab">
                                                <form onSubmit={this.editEmpresa}>
                                                    <div className="row form-group col-12 ">
                                                        <label className="col-3">Nombre Cta Correo </label>
                                                        <input  name="NombreCtaCorreoFacturacion" 
                                                                className="form-control col-4" 
                                                                onChange={this.handleChange} 
                                                                defaultValue={this.state.NombreCtaCorreoFacturacion} 
                                                                placeholder="Nombre Cta Correo" 
                                                                type="email" 
                                                                required/>
                                                        <label className="col-1">Clave</label>
                                                        <input  name="ClaveCtaCorreoFacturacion" 
                                                                className="form-control col-3" 
                                                                onChange={this.handleChange} 
                                                                defaultValue={this.state.ClaveCtaCorreoFacturacion} 
                                                                placeholder="Clave" 
                                                                type={this.state.type}
                                                                required/>
                                                        <button className="col-1 bg-dark text-white text-center" onClick={this.showHide}>{this.state.type === 'text' ? 'Ocultar' : 'Ver'}</button>
                                                    </div>

                                                    <div className="row form-group col-12 ">
                                                        <label className="col-3">Servidor Saliente</label>
                                                        <input  name="ServidorSaliente" 
                                                                className="form-control col-4" 
                                                                onChange={this.handleChange} 
                                                                defaultValue={this.state.ServidorSaliente} 
                                                                placeholder="Servidor Saliente" 
                                                                type="text" 
                                                                required/>
                                                        <label className="col-1">Puerto</label>
                                                        <input  name="Puerto" 
                                                                className="form-control col-2" 
                                                                onChange={this.handleChange} 
                                                                defaultValue={this.state.Puerto} 
                                                                placeholder="Puerto" 
                                                                type="text" 
                                                                required/>
                                                    </div>

                                                    <button className="btn btn-primary" type="submit">Guardar</button>
                                                </form>
                                                

                                            </div>  
                                            {/* ################################   Datos Adicionales ####################################### */}
                                            <div className="tab-pane fade" id="pills-profile" role="tabpanel" aria-labelledby="pills-profile-tab">
                                                {/* <div className="row form-group col-12 ">
                                                    <label className="col-3">Usuario Sol </label>
                                                    <input  name="UsuarioSol" 
                                                            className="form-control col-3" 
                                                            onChange={this.handleChange} 
                                                            value={this.state.UsuarioSol} 
                                                            placeholder="Usuario Sol" 
                                                            type="text" 
                                                            required/>
                                                    <label className="col-2">Clave Sol </label>
                                                    <input  name="ClaveSol" 
                                                            className="form-control col-3" 
                                                            onChange={this.handleChange} 
                                                            value={this.state.ContraseñaSol} 
                                                            placeholder="Clave Sol " 
                                                            type={this.state.type}
                                                            required/>
                                                    <button className="col-1 bg-dark text-white text-center" onClick={this.showHide}>{this.state.type === 'text' ? 'Ocultar' : 'Ver'}</button>
                                                </div>

                                                <div className="row form-group col-12 ">
                                                    <label className="col-3">Usuario Ose </label>
                                                    <input  name="UsuarioOse" 
                                                            className="form-control col-3" 
                                                            onChange={this.handleChange} 
                                                            value={this.state.UsuarioOse} 
                                                            placeholder="Usuario Ose" 
                                                            type="text" 
                                                            required/>
                                                    <label className="col-2">Clave Ose </label>
                                                    <input  name="ClaveOse" 
                                                            className="form-control col-3" 
                                                            onChange={this.handleChange} 
                                                            value={this.state.ContraseñaOse} 
                                                            placeholder="Clave Ose " 
                                                            type={this.state.type}
                                                            required/>
                                                    <button className="col-1 bg-dark text-white text-center" onClick={this.showHide}>{this.state.type === 'text' ? 'Ocultar' : 'Ver'}</button>
                                                </div>

                                                <div className="row form-group col-12 ">
                                                    <label className="col-3">Path A</label>
                                                    <input  name="PathA" 
                                                            className="form-control col-3" 
                                                            onChange={this.handleChange} 
                                                            value={this.state.PathA} 
                                                            placeholder="Path A" 
                                                            type="text" 
                                                            required/>
                                                    <label className="col-2">Path B</label>
                                                    <input  name="PathB" 
                                                            className="form-control col-4" 
                                                            onChange={this.handleChange} 
                                                            value={this.state.PathB} 
                                                            placeholder="Path B"
                                                            type="text" 
                                                            required/>
                                                </div> */}
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )
        // }



    }

}

export default ConfigFacElectronica