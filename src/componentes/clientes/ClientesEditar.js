import React from 'react';
import {Link} from 'react-router-dom';
import PageLoading from './PageLoading';
import ClienteForm from "./ClientesForm";
import { async } from 'q';

class ClientesEditar extends React.Component{
    constructor(){
        super();
        this.state={
            loading: true,
            error: null,
            form:{
                IdCliente:"",
                IdTipoCliente:"",
                IdTipoPersona:"",
                IdTipoDocumento:"",
                NroTipoDocumento:"",
                RazonSocial:"",
                NombreComercial:"",
                ApellidoPaterno:"",
                ApellidoMaterno:"",
                PrimerNombre:"",
                SegundoNombre:"",
                Direccion:"",
                Telefono:"",
                Celular:"",
                CorreoElectronico:"",
                PersonaContacto:"",
                BuenContribuyente:false,
                AgentePercepcion:false,
                AgenteRetencion:false,
                Prico:false,
                DAOT:false,
                CIIU:null,
                IdTipoMoneda:null,
                LineaCredito:null,
                FormaPago:null,
                EstadoSunat:null,
                Situacion:null,
                Ubigeo:"",
                Region:"",
                Provincia:"",
                Distrito:"",
                IdEmpresa:"",
                Estado:"",
            },
            data:{
                results:[]
            },
            dataMoneda:{
                results:[]
            },
            datareg:[],
            dataprov:[],
            datadist:[],
        };
    }

    componentDidMount(){
        this.TraerClientePorId();
        this.listaMonedas();
    };




    CargarProvincias = async (codreg)=>{
        const dataP = await this.state.data.results.filter((item)=>{
            return item.CodRegion===codreg && item.CodDistrito==="00" && item.CodProvincia!="00"
        });
        // console.log(dataP);
        this.setState({
            dataprov: dataP,
            form:{
                ... this.state.form,
                Region: codreg,
                Provincia: null
            },
            datadist:[],
        });
        //console.log(this.state);
    };
    
    CargarDistritos = async (codprov)=>{
        const dataD = await this.state.data.results.filter((item)=>{
            return item.CodRegion===this.state.form.Region && item.CodProvincia===codprov && item.CodDistrito!="00"
        });
        this.setState({
            datadist: dataD,
            form:{
                ... this.state.form,
                Provincia: codprov,
                Distrito: null
            },                    
            
        });
    };

/* ******************************************************************
        FUNCION: TRAE UN CLIENTE POR ID
* ******************************************************************/
    TraerClientePorId = async () =>{
        this.setState({loading:true, error:null});
        try {
            // const response = await fetch(`/api/clientes/item/${this.props.match.params.idcliente}`);
            const response = await fetch(`/api/clientes/item/${this.props.idcliente}`);
            const regcli = await response.json();
            this.setState({
                loading: false,
                form:{
                    IdCliente:regcli.results[0].IdCliente,
                    IdTipoCliente:regcli.results[0].IdTipoCliente,
                    IdTipoPersona:regcli.results[0].IdTipoPersona,
                    IdTipoDocumento:regcli.results[0].IdTipoDocumento,
                    NroTipoDocumento:regcli.results[0].NroTipoDocumento,
                    RazonSocial:regcli.results[0].RazonSocial? regcli.results[0].RazonSocial:"",
                    NombreComercial:regcli.results[0].NombreComercial,
                    ApellidoPaterno:regcli.results[0].ApellidoPaterno,
                    ApellidoMaterno:regcli.results[0].ApellidoMaterno,
                    PrimerNombre:regcli.results[0].PrimerNombre? regcli.results[0].PrimerNombre:"",
                    SegundoNombre:regcli.results[0].SegundoNombre? regcli.results[0].SegundoNombre:"",
                    Direccion:regcli.results[0].Direccion,
                    Telefono:regcli.results[0].Telefono,
                    Celular:regcli.results[0].Celular,
                    CorreoElectronico:regcli.results[0].CorreoElectronico,
                    PersonaContacto:regcli.results[0].PersonaContacto,
                    BuenContribuyente:regcli.results[0].BuenContribuyente==="Si"? true:false,
                    AgentePercepcion:regcli.results[0].AgentePercepcion==="Si"? true:false,
                    AgenteRetencion:regcli.results[0].AgenteRetencion==="Si"? true:false,
                    Prico:regcli.results[0].Prico==="Si"? true:false,
                    DAOT:regcli.results[0].DAOT==="Si"? true:false,
                    CIIU:regcli.results[0].CIIU,
                    IdTipoMoneda: regcli.results[0].IdTipoMoneda ,
                    LineaCredito: regcli.results[0].LineaCredito,
                    FormaPago: regcli.results[0].FormaPago,
                    EstadoSunat: regcli.results[0].EstadoSunat,
                    Situacion: regcli.results[0].Situacion,
                    Ubigeo:regcli.results[0].Ubigeo? regcli.results[0].Ubigeo:"",
                    Region:regcli.results[0].Ubigeo? regcli.results[0].Ubigeo.substr(0,2):"",
                    Provincia:regcli.results[0].Ubigeo? regcli.results[0].Ubigeo.substr(2,2):"",
                    Distrito:regcli.results[0].Ubigeo? regcli.results[0].Ubigeo.substr(4,2):"",
                    IdEmpresa:regcli.results[0].Idempresa,
                    Estado: regcli.results[0].Estado,
    
                }
            });
            console.log(regcli.results[0].IdTipoMoneda);
            await this.listaUbigeos();
            await this.CargarProvincias(regcli.results[0].Ubigeo.substr(0,2)); 
            await this.CargarDistritos(regcli.results[0].Ubigeo.substr(2,2)); 
            this.setState({
                form:{
                    ... this.state.form,
                    Distrito: regcli.results[0].Ubigeo.substr(4,2)
                },                    
                
            });
            //console.log(regcli.results[0]);

        }catch(error){
            this.setState({
                loading: false,
                error: error,
            });
        }
    };

/* ******************************************************************
        FUNCION: OBTIENE LA LISTA DE MONEDAS
* ******************************************************************/
        listaMonedas = async () =>{
        this.setState({loading:true, error:null});
        try {
            const response = await fetch(`/api/clientes/monedas/`);
            const dataMoneda = await response.json();
            this.setState({
                loading: false,
                dataMoneda: dataMoneda,
                
            });

        }catch(error){
            this.setState({
                loading: false,
                error: error,
            });
        }
    };

/* ******************************************************************
        FUNCION: TRAE LA LISTA DE UBIGEOS
* ******************************************************************/
    listaUbigeos = async () =>{
        this.setState({loading:true, error:null});
        try {
            const response = await fetch(`/api/clientes/ubigeos/`);
            const data = await response.json();
            this.setState({
                loading: false,
                data: data,
            });

            const dataR = await this.state.data.results.filter((item)=>{
                return item.CodProvincia==="00"
            });
            this.setState({
                datareg: dataR,
           });

        }catch(error){
            this.setState({
                loading: false,
                error: error,
            });
        }
    };

/* ******************************************************************
        FUNCION: ACTUALIZA DATOS DE CLIENTE
* ******************************************************************/
    actualizarCliente = async ()=>{ 
        this.setState({loading:true, error:null});
        try{
            const config = {
                method: 'PUT',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    IdTipoCliente: this.state.form.IdTipoCliente, 
                    IdTipoPersona: this.state.form.IdTipoPersona,
                    IdTipoDocumento: this.state.form.IdTipoDocumento, 
                    NroTipoDocumento: this.state.form.NroTipoDocumento, 
                    RazonSocial: this.state.form.RazonSocial, 
                    NombreComercial: this.state.form.NombreComercial,
                    ApellidoPaterno:this.state.form.ApellidoPaterno,
                    ApellidoMaterno:this.state.form.ApellidoMaterno,
                    PrimerNombre:this.state.form.PrimerNombre,
                    SegundoNombre:this.state.form.SegundoNombre,
                    Ubigeo:this.state.form.Ubigeo,
                    Direccion: this.state.form.Direccion,
                    Telefono: this.state.form.Telefono,
                    Celular: this.state.form.Celular,
                    CorreoElectronico: this.state.form.CorreoElectronico,
                    PersonaContacto: this.state.form.PersonaContacto,
                    BuenContribuyente: this.state.form.BuenContribuyente? 'Si' : 'No',
                    AgentePercepcion: this.state.form.AgentePercepcion? 'Si' : 'No',
                    AgenteRetencion: this.state.form.AgenteRetencion? 'Si' : 'No',
                    Prico: this.state.form.Prico? 'Si' : 'No',
                    DAOT: this.state.form.DAOT? 'Si' : 'No',
                    CIIU: this.state.form.CIIU,
                    IdTipoMoneda: this.state.form.IdTipoMoneda,
                    LineaCredito: this.state.form.LineaCredito,
                    FormaPago: this.state.form.FormaPago,
                    EstadoSunat: this.state.form.EstadoSunat,
                    Situacion:this.state.form.Situacion,
                    Estado:this.state.form.Estado,
                })
            };
            // const response = await fetch(`/api/clientes/actualizar/${this.props.match.params.idcliente}`, config) ;
            const response = await fetch(`/api/clientes/actualizar/${this.props.idcliente}`, config) ;
            this.setState({loading:false});
            //console.log(config);

            /* LUEGO DE REALIZAR LA ACTULIZACION REGRESAMOS A LA PAGINA DONDE LISTA LOS CLIENTES */
            /* ================================================================================= */
            // this.props.history.push('/listaclientes');
            this.props.listaClientes();
            this.props.onClose();
            
        }catch (error){
            this.setState({
                loading: false,
                error: error,
            });
        }
    };

    handleChange = (e)=>{
        this.setState({
            form:{
                ... this.state.form,
                [e.target.name]: e.target.value,

            },
        });
    }

    handleChangeCheckBox = (e)=>{
        this.setState({
            form:{
                ... this.state.form,
                [e.target.name]: e.target.checked

            },
        });
    }

    handleChangeRegion = (e)=>{
        const dataP = this.state.data.results.filter((item)=>{
            return item.CodRegion===e.target.value && item.CodDistrito==="00" && item.CodProvincia!="00"
        });
        // console.log(dataP);
        this.setState({
            dataprov: dataP,
            form:{
                ... this.state.form,
                Region: e.target.value,
                Provincia: null,
                Ubigeo: e.target.value,
            },
            datadist:[],
        });
        //console.log(this.state);
    };

    handleChangeProvincia = (e)=>{
        const dataD = this.state.data.results.filter((item)=>{
            return item.CodRegion===this.state.form.Region && item.CodProvincia===e.target.value && item.CodDistrito!="00"
        });
        this.setState({
            datadist: dataD,
            form:{
                ... this.state.form,
                Provincia: e.target.value,
                Distrito: null,
                Ubigeo: `${this.state.form.Region}${e.target.value}`,
            },                    
            
        });
    };

    handleChangeDistrito = (e)=>{
        this.setState({
            form:{
                ... this.state.form,
                [e.target.name]: e.target.value,
                Ubigeo:`${this.state.form.Region}${this.state.form.Provincia}${e.target.value}`,

            },
        });
    
    };
    

    handleSubmit= async (e) => {
        e.preventDefault();
        this.actualizarCliente();
    };

    handleSubmitVolver= async (e) => {
        e.preventDefault();
        this.props.history.push('/listaclientes');
    };


    render(){
        /* SI HUBO ERROR AL CARGAR LA DATA MOSTRAMOS EL ERROR */
        /* ================================================== */
        if(this.state.error){
            return `Error: ${this.state.error.message}`;
        }

        /* MOSTRAMOS UN PRE-LOAD AL CARGAR LA DATA */
        /* ================================================== */
        if(this.state.loading === true && this.state.data=== undefined){
            return <PageLoading/>;
        }

        // const listaregiones= this.state.data.results.filter((item)=>{
        //     return item.CodProvincia==="00"
        // });

        return(
            <div className="container">
                <div className="card bg-light">
                    <div className="card-header bg-dark text-white text-center p-100">Modificar Cliente</div>
                    <div className="card-body">
                        <ClienteForm 
                            
                            onClose={this.props.onClose}
                            onChange={this.handleChange}
                            onChangeCheckBox={this.handleChangeCheckBox}
                            onChangeRegion={this.handleChangeRegion}
                            onChangeProvincia={this.handleChangeProvincia}
                            onChangeDistrito={this.handleChangeDistrito}
                            onSubmit={this.handleSubmit}
                            onSubmitVolver={this.handleSubmitVolver}
                            formValues={this.state.form}
                            error={this.state.error}
                            datareg={this.state.datareg}
                            dataprov={this.state.dataprov}
                            datadist={this.state.datadist}
                            error={this.state.error}
                            dataMoneda={this.state.dataMoneda}
                            accion="Actualizar Cliente"
                        />
                    </div>
                </div>
            </div>
        )
    }
}

export default ClientesEditar;