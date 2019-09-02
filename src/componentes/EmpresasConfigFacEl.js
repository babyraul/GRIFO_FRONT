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

            dataTD:{
                tipoDocumento:[] //Todos los documentos que estan en la tabla TipoDocumentoSunat
            },
            IdTipoDocTabla:'',
            IdTipoDocumento:2,
            Proveedor:'Sunat',
            UsuarioProveedor: '',
            ClaveProveedor: '',
            Ruta:'',

            dataDet:{
                Detalles:[] //Todos los documentos registrados en una empresa (relleno de la tabla)
            },

            DetallesTemp:[],

            AddOrEdit:1,

            loading: true,
            error:null,
            type: 'password',
        }
        this.obtenerEmpresaCtaFact=this.obtenerEmpresaCtaFact.bind(this)
        this.getTipoDocumento=this.getTipoDocumento.bind(this)

        this.listTipoDocumentoSunat = this.listTipoDocumentoSunat.bind(this)
        this.addTipoDocumentoSunat = this.addTipoDocumentoSunat.bind(this)
        this.LimpiarPantalla = this.LimpiarPantalla.bind(this)
        this.filtrarInfoParaEditar = this.filtrarInfoParaEditar.bind(this)
        this.editTipoDocumentoSunat = this.editTipoDocumentoSunat.bind(this)
        this.addOrEditTipoDocumentoSunat = this.addOrEditTipoDocumentoSunat.bind(this)

        this.editEmpresa=this.editEmpresa.bind(this)
        this.showHide = this.showHide.bind(this);
    }

    componentDidMount = () => {
        this.setState({
            IdEmpresa: this.props.match.params.id
        })
        this.obtenerEmpresaCtaFact(this.props.match.params.id)
        this.getTipoDocumento()
        this.listTipoDocumentoSunat(this.props.match.params.id)
        //this.intervalo = setInterval(this.obtenerEmpresaCtaFact,5000);
        //console.log(this.state)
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
        fetch(`/api/configFactElectronica/configFacElEmpresa/edit/${this.state.IdEmpresa}`,{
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
        //this.LimpiarPantalla();
        //this.props.history.push('/empresas');
    }

    getTipoDocumento = async() => {
            this.setState({loading:true, error:null})
            try {
                const response = await fetch('/api/configFactElectronica/configFacElEmpresa/documentoSunat/tipoDoc');
                const data = await response.json();
                console.log(data)
                this.setState({
                    loading: false,
                    dataTD: data
                })
            }catch(error){
                this.setState({loading: false, error: error})
            }
        }

        tipoDocumentoChange = (event) => {
            this.setState({
                IdTipoDocumento: event.target.value 
            })
        }

    listTipoDocumentoSunat = async(IdEmpresa) =>{
        //Va la ruta que lista elemento a la tabla DetallesEmpresaProveedorTipoDocSunat
        this.LimpiarPantalla();

        this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/configFactElectronica/configFacElDetalles/Detalles/${IdEmpresa}`);
            const data = await response.json();
            console.log(data)
            this.setState({
                loading: false,
                dataDet: data
            })
        }catch(error){
            this.setState({loading: false, error: error})
        }
        
    }

    addOrEditTipoDocumentoSunat = (e) => {
        //Evaluar si se añadirà uno nuevo o se editará uno ya existente
        e.preventDefault()
        if (this.state.AddOrEdit === 1) {
            this.addTipoDocumentoSunat();
        }else{
            this.editTipoDocumentoSunat();
        }
    }

    addTipoDocumentoSunat = async (e) => {
        //Va la ruta que agrega elementos de tabla DetallesEmpresaProveedorTipoDocSunat
        //e.preventDefault()
        try{
            const res = await fetch(`/api/configFactElectronica/configFacElEmpresa/DetallesAdd/add`,{
                method:'POST',
                body: JSON.stringify({
                    IdEmpresa: this.state.IdEmpresa,
                    Proveedor: this.state.Proveedor,
                    IdTipoDocumentoSunat: this.state.IdTipoDocumento,
                    UsuarioProveedor: this.state.UsuarioProveedor,
                    ClaveProveedor: this.state.ClaveProveedor,
                    Ruta: this.state.Ruta,              
                }),
                headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
                }
            })        
            console.log(res.json())    
        }
        catch (err) {console.log(err)}
        
        this.listTipoDocumentoSunat(this.state.IdEmpresa)
    }

    editTipoDocumentoSunat = async (e) => {
        //e.preventDefault()
        console.log(this.state)
        try{
            const res = await fetch(`/api/configFactElectronica/configFacElDetalles/DetallesEdit/${this.state.IdTipoDocTabla}`,{
                method:'PUT',
                body: JSON.stringify({
                    Proveedor: this.state.Proveedor,
                    IdTipoDocumentoSunat: this.state.IdTipoDocumento,
                    UsuarioProveedor: this.state.UsuarioProveedor,
                    ClaveProveedor: this.state.ClaveProveedor,
                    Ruta: this.state.Ruta,              
                }),
                headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
                }
            })
            console.log(res.json())
            
        }
        catch (err) {console.log(err)}
        this.setState({
            AddOrEdit: 1
        })        
        this.listTipoDocumentoSunat(this.state.IdEmpresa)
    }
    
    filtrarInfoParaEditar = (e) => {
        //Vamos a traer la info del tipo de documento que se ha registrado, para posteriormente filtrarlo y para editar
        this.state.DetallesTemp = this.state.dataDet.Detalles.filter((obj) => {
            return obj.IdTabla ==  e.target.value 
        })
       
        this.setState({
            IdTipoDocTabla:e.target.value,
            AddOrEdit: 2
        }) 
        this.llenarInfo()
    }

    llenarInfo = () => {
        this.setState({
            IdTipoDocumento:this.state.DetallesTemp[0].IdTipoDocumentoSunat,
            Proveedor:this.state.DetallesTemp[0].Proveedor,
            UsuarioProveedor: this.state.DetallesTemp[0].Usuario,
            ClaveProveedor: this.state.DetallesTemp[0].Clave,
            Ruta:this.state.DetallesTemp[0].Ruta,

        });
    }

    LimpiarPantalla = () =>{
        this.setState({
            IdTipoDocumento:2,
            Proveedor:'Sunat',
            UsuarioProveedor: '',
            ClaveProveedor: '',
            Ruta:''
        });
        
    }

    handleChange = (event)=>{
        const {name,value}= event.target
        this.setState({
            [name]:value
        })
        
    }

    handleChangeProveedor = (event)=>{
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
                                                        <button className="col-1 bg-dark text-white text-center" onClick={this.showHide}>{this.state.type === 'text' ? 'Oculto' : 'Ver'}</button>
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
                                                                type="number" 
                                                                min="900"
                                                                max="999"
                                                                step="1"
                                                                required/>
                                                    </div>

                                                    <button className="btn btn-primary" type="submit">Guardar</button>
                                                </form>
                                                

                                            </div>  
                                            {/* ################################   Datos Adicionales ####################################### */}
                                            <div className="tab-pane fade" id="pills-profile" role="tabpanel" aria-labelledby="pills-profile-tab">

                                                <form onSubmit={this.addOrEditTipoDocumentoSunat}>
                                                    <div className="row form-group col-12 ">
                                                        <label className="col-2">Tipo documento</label>
                                                        <select required className="btn btn-outline-dark dropdown-toggle col-10" aria-haspopup="true" name="tipoDocumento" value={this.state.IdTipoDocumento} onChange={this.tipoDocumentoChange} >{
                                                            this.state.dataTD.tipoDocumento.map((obj) => {
                                                            return <option key={obj.IdTipoDocumentoSunat} value={obj.IdTipoDocumentoSunat}>{obj.Codigo + " - "}{obj.Descripcion}</option> 
                                                        })}</select>
                                                    </div>

                                                    <div className="row form-group col-12 ">
                                                        <label className="col-2">Proveedor </label>
                                                        <select required id="Proveedor" className="btn btn-outline-dark dropdown-toggle col-3" name="Proveedor" onChange={this.handleChangeProveedor} value={this.state.Proveedor} aria-haspopup="true" aria-expanded="false" >
                                                            <option value="Sunat" >Sunat</option>
                                                            <option value="OSE" >OSE</option>
                                                        </select>

                                                        <label className="col-1">User</label>
                                                        <input  name="UsuarioProveedor" 
                                                                className="form-control col-2" 
                                                                onChange={this.handleChange} 
                                                                value={this.state.UsuarioProveedor} 
                                                                placeholder="Usuario" 
                                                                type="text" 
                                                                required/>

                                                        <label className="col-1">Clave</label>
                                                        <input  name="ClaveProveedor" 
                                                                className="form-control col-2" 
                                                                onChange={this.handleChange} 
                                                                value={this.state.ClaveProveedor} 
                                                                placeholder="Clave " 
                                                                type={this.state.type}
                                                                required/>
                                                        <button className="col-1 bg-dark text-white text-center" onClick={this.showHide}>{this.state.type === 'text' ? 'Oculto' : 'Ver'}</button>
                                                    </div>
                                                    
                                                    <div className="row form-group col-12 ">
                                                        <label className="col-2">Ruta</label>
                                                        <input  name="Ruta" 
                                                                className="form-control col-3" 
                                                                onChange={this.handleChange} 
                                                                value={this.state.Ruta} 
                                                                placeholder="Ruta" 
                                                                type="text" 
                                                                required/>
                                                        <button className="btn btn-primary m-2" type="submit">Añadir</button>
                                                    </div>
                                                    
                                                </form>
                                                <table className="table table-hover text-center">
                                                    <thead className="text-center bg-dark text-white">
                                                        <tr>
                                                            <th scope="col">Tipo de Documento</th>
                                                            <th scope="col">Proveedor</th>
                                                            <th scope="col">Usuario</th>
                                                            <th scope="col">Clave</th>
                                                            <th scope="col">Ruta</th>

                                                            <th scope="col">Acción</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {
                                                            this.state.dataDet.Detalles.map((obj)=>{
                                                                return(
                                                                    <tr key={obj.IdTabla}>
                                                                        <td>{obj.Descripcion}</td>
                                                                        <td>{obj.Proveedor}</td>
                                                                        <td>{obj.Usuario}</td>
                                                                        <td>{obj.Clave}</td>
                                                                        <td>{obj.Ruta}</td>
                                                                        <td>
                                                                            <button name={obj.Descripcion} value={obj.IdTabla} onClick={this.filtrarInfoParaEditar} className="badge badge-light">Editar</button>
                                                                        </td>
                                                                    </tr>
                                                                )
                                                            })
                                                        }
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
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