import React from 'react';
import {Link} from 'react-router-dom';
import PageLoading from './PageLoading';
import ClienteForm from "./ClientesForm";
import { async } from 'q';

class ClientesEditar extends React.Component{
    constructor(){
        super();
        this.state={
            form:{
                TipoCliente:"1",
                TipoDocumento:"1",
                NroDocumento:"",
                RazonSocial:"",
                NombreComercial:"",
                Region:"",
                Provincia:"",
                Distrito:"",
                Ubigeo:"",
                Direccion:"",
                Telefono:"",
                Celular:"",
                CorreoElectronico:"",
                PersonaContacto:""
            },
            loading: true,
            error: null,
            data:{
                results:[]
            },
            datareg:[],
            dataprov:[],
            datadist:[],
        };
    }

    componentDidMount(){
        this.TraerClientePorId();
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

    TraerClientePorId = async () =>{
        this.setState({loading:true, error:null});
        try {
            const response = await fetch(`/api/clientes/item/${this.props.match.params.idcliente}`);
            const regcli = await response.json();
            this.setState({
                loading: false,
                form:{
                    TipoCliente:regcli.results[0].IdTipoCliente,
                    TipoDocumento:regcli.results[0].IdTipoDocumento,
                    NroDocumento:regcli.results[0].NroTipoDocumento,
                    RazonSocial:regcli.results[0].RazonSocial,
                    NombreComercial:regcli.results[0].NombreComercial,
                    
                    Region:regcli.results[0].Ubigeo.substr(0,2),
                    Provincia:regcli.results[0].Ubigeo.substr(2,2),
                    Distrito:regcli.results[0].Ubigeo.substr(4,2),

                    Ubigeo:regcli.results[0].Ubigeo,
                    Direccion:regcli.results[0].Direccion,
                    Telefono:regcli.results[0].Telefono,
                    Celular:regcli.results[0].Celular,
                    CorreoElectronico:regcli.results[0].CorreoElectronico,
                    PersonaContacto:regcli.results[0].PersonaContacto
    
                }
            });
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
                    IdTipoCliente: this.state.form.TipoCliente, 
                    IdTipoDocumento: this.state.form.TipoDocumento, 
                    NroTipoDocumento: this.state.form.NroDocumento, 
                    RazonSocial: this.state.form.RazonSocial, 
                    NombreComercial: this.state.form.NombreComercial,
                    Ubigeo:this.state.form.Ubigeo,
                    Direccion: this.state.form.Direccion,
                    Telefono: this.state.form.Telefono,
                    Celular: this.state.form.Celular,
                    Correo: this.state.form.CorreoElectronico,
                    Contacto: this.state.form.PersonaContacto
                })
            };
            const response = await fetch(`/api/clientes/actualizar/${this.props.match.params.idcliente}`, config) ;
            this.setState({loading:false});
            //console.log(config);

            /* LUEGO DE REALIZAR LA ACTULIZACION REGRESAMOS A LA PAGINA DONDE LISTA LOS CLIENTES */
            /* ================================================================================= */
            this.props.history.push('/listaclientes');
            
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
                            onChange={this.handleChange}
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
                            accion="Actualizar Cliente"
                        />
                    </div>
                </div>
            </div>
        )
    }
}

export default ClientesEditar;