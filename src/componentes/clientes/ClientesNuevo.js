import React from 'react';
import {Link} from 'react-router-dom';
import PageLoading from './PageLoading';
import ClienteForm from "./ClientesForm";
import { async } from 'q';

class ClientesNuevo extends React.Component{
    
    state={
        form:{
            TipoCliente:"1",
            TipoDocumento:"1",
            NroDocumento:"",
            RazonSocial:"",
            NombreComercial:"",
            Region:"",
            Provincia:"",
            Distrito:"",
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

    componentDidMount(){
        this.listaUbigeos();
        //setInterval(this.listaClientes,5000);
    };

    listaUbigeos = async () =>{
        this.setState({loading:true, error:null});
        try {
            const response = await fetch(`/api/ubigeos`);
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

    handleChange = (e)=>{
        this.setState({
            form:{
                ... this.state.form,
                [e.target.name]: e.target.value,

            },
        });

        if(e.target.name==="Region"){

            const dataP = this.state.data.results.filter((item)=>{
                return item.CodRegion===e.target.value && item.CodDistrito==="00" && item.CodProvincia!="00"
            });
            this.setState({
                dataprov: dataP,
                
            });
        }
        if(e.target.name==="Provincia"){

            const dataD = this.state.data.results.filter((item)=>{
                return item.CodRegion===this.state.form.Region && item.CodProvincia===e.target.value && item.CodDistrito!="00"
            });
            this.setState({
                datadist: dataD,
               
            });

            // this.setState({
            //     ejm: e.target.value,
            // });
        }
    };

    

    handleSubmit= async (e) => {
        e.preventDefault();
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
                    <ClienteForm 
                        onChange={this.handleChange}
                        onSubmit={this.handleSubmit}
                        formValues={this.state.form}
                        error={this.state.error}
                        datareg={this.state.datareg}
                        dataprov={this.state.dataprov}
                        datadist={this.state.datadist}
                     />
            </div>
        )
    }
}

export default ClientesNuevo;