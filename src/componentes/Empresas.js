import React from 'react';
import './styles/tabla.css';
import LinkButton from "../componentes/LinkButton";
//componentes
import EmpresasTablaList from './empresasComponentes/EmpresasTablaList.js';
//Header
import Header from "../componentes/Header";
import parent_icon_header from "../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../componentes/images/icons8-clipboard-52.png";

import {Link} from 'react-router-dom';
import PageLoading from './PageLoading.js';
//Pdf
import jsPDF from "jspdf";
import apiFetch from '../helpers/apiFetch';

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
        this.handleSavePDF = this.handleSavePDF.bind(this);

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
            // console.log(data.empresas)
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
        const {name,value}= e.target
        this.setState({
            [name]:value
        })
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
    //Cambiar acá si es necesario mostrar más datos en el pdf
    handleSavePDF(e) {
        e.preventDefault();
        let doc = new jsPDF({
          orientation: "landscape"
        });
        
        var pageHeight =
          doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
        var pageWidth =
          doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
        doc.setFontSize(14);
        doc.text("RELACION DE EMPRESAS ACTIVAS", 100, 10);
        doc.autoTable({
          body: this.state.data.empresas,
          columns:[
            {header: 'RUC', dataKey: 'Ruc'},
            {header: 'RAZÓN SOCIAL', dataKey: 'RazonSocial'},
            {header: 'NOMBRE COMERCIAL', dataKey: 'NombreComercial'},
            {header: 'UBIGEO', dataKey: 'Ubigeo'},
            {header: 'DIRECCIÓN', dataKey: 'Direccion'},
            {header: 'TELEFONO', dataKey: 'Telefono'},
            {header: 'CORREO ELECTRÓNICO', dataKey: 'CorreoElectronico'},
            {header: 'PÁGINA WEB', dataKey: 'PaginaWeb'},
            {header: 'ESTADO', dataKey: 'Estado'}
          ],
          styles: {
            fontSize: 11,
        },
        }).setFontSize(11);
        doc.setFontSize(10);
        doc.setFontType("italic");
        doc.text("Contatrib ERP", pageWidth - 7, pageHeight - 7, "right");
    
        doc.save("relación_Empresas.pdf");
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
                <div className="container" >
                    <div  className="row justify-content-md-center">
                        <div className="col s8" >
                            <form>
                                {/* <input id="buscar" type="text" placeholder="Buscar" value={this.state.buscar}
                                        onChange={this.handleChange}/> */}
                                        <div align ="right" className="mr-4 mb-2">
                                <LinkButton title="Nueva Empresa" className="btn btn-outline-primary ml-1 mr-1" to= "/empresas/add"><i className="ml-1 fa fa-plus-square" ></i></LinkButton>
                                <LinkButton title="Gestión de Precios" className="btn btn-outline-warning ml-1 mr-1" to= "/empresas/precios"><i className="ml-1 fa fa-coins" ></i></LinkButton>
                                <LinkButton title="Gestión de Vehículos" className="btn btn-outline-dark ml-1 mr-1" to= "/empresas/vehiculos"><i className="fas fa-car"></i></LinkButton>
                                <LinkButton title="Gestión de Transportistas" className="btn btn-outline-success ml-1 mr-1" to= "/empresas/transportistas"><i class="fas fa-biking"></i></LinkButton>
                                <button title="Guardar PDF" className="btn btn-outline-danger ml-1 mr-1" onClick={this.handleSavePDF}> <i className="fas fa-file-pdf" ></i></button>
                                </div>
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