import React from 'react';
import {Link} from 'react-router-dom';
import PageLoading from './PageLoading';
import ClienteForm from "./ClientesForm";
import { async } from 'q';

class ClientesNuevo extends React.Component{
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
            loading: false,
            error: null,
            ejm:"",
            data:{
                results:[]
            },
            datareg:[],
            dataprov:[],
            datadist:[],
        };
    }

    componentDidMount(){
        this.listaUbigeos();
        //setInterval(this.listaClientes,5000);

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

    crearCliente = async ()=>{ 
        this.setState({loading:true, error:null});
        try{
            const config = {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    IdCliente: "1",
                    IdTipoCliente: this.state.form.TipoCliente, 
                    IdTipoDocumento: this.state.form.TipoDocumento, 
                    NroTipoDocumento: this.state.form.NroDocumento, 
                    RazonSocial: this.state.form.RazonSocial, 
                    NombreComercial: this.state.form.NombreComercial,
                    Ubigeo:this.state.form.Ubigeo,
                    Direccion: this.state.form.Direccion,
                    Telefono:this.state.form.Telefono,
                    Celular: this.state.form.Celular,
                    Correo:this.state.form.CorreoElectronico,
                    Contacto:this.state.form.PersonaContacto
                })
            };
            const response = await fetch(`/api/clientes`, config) ;
            this.setState({loading:false});

            /* LUEGO DE REALIZAR EL REGISTRO REGRESAMOS A LA PAGINA DONDE LISTA LOS CLIENTES */
            /* ============================================================================= */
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
                Ubigeo: `${this.state.form.Region}${this.state.form.Provincia}${e.target.value}`,

            },
        });
    
    };
    

    handleSubmit= async (e) => {
        e.preventDefault();
        this.crearCliente();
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
                    <div className="card-header bg-dark text-white text-center">Nuevo Cliente</div>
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
                            accion="Registrar Cliente"
                        />
                    </div>
                </div>
            </div>
        )
    }
}

export default ClientesNuevo;