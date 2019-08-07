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
        data:{
            results:[]
        },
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
    };


    handleSubmit= async (e) => {
        e.preventDefault();
        this.setState({loading:true, error:null});
        try {
            const response = await fetch(`/api/ubigeos`);
            const data = await response.json();
            this.setState({
                loading: true,
                data: data,
            });
        }catch(error){
            this.setState({
                loading: false,
                error: error,
            });
        }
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
                        data={this.state.data.results}
                     />
            </div>
        )
    }
}

export default ClientesNuevo;