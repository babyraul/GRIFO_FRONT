import React from 'react';
import {Link} from 'react-router-dom';
import PageLoading from '../PageLoading';
import ClienteForm from "./ClientesForm";

class ClientesNuevo extends React.Component{

    constructor(){
        super()
        this.state={
            loading: true,
            error:null,
            data:{
                results:[]
            },
        }
    }

    componentDidMount(){
        // this.listaClientes()
    }
    
    handleSubmit = e =>{
        e.preventSubmit()
        
    }


    // listaClientes = async () =>{
    //     this.setState({loading:true, error:null});
    //     try {
    //         const response = await fetch(`/api/clientes/`);
    //         const data = await response.json();
    //         this.setState({
    //             loading: false,
    //             data: data,
    //         });
    //     }catch(error){
    //         this.setState({
    //             loading: false,
    //             error: error,
    //         });
    //     }
    // }



    render(){
        if(this.state.loading === true){
            return <PageLoading/>;
        }

        if(this.state.data.results.length === 0){
            return (
                <div>
                    <h4>No se encontraron registros...</h4>
                    <Link className="btn btn-primary" to= "">Crear Nuevo Cliente</Link>
                </div>
            );
        }
        if(this.state.data.error){
            return `Error: ${this.state.error.message}`;
        }
        return(
            <div className="container">
                    <ClienteForm />
            </div>
        )
    }
}

export default ClientesNuevo;