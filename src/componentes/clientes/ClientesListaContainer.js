import React from 'react';
import PageLoading from '../PageLoading';
import ClientesLista from './ClientesLista';
import {Link} from 'react-router-dom';


class ClientesListaContainer extends React.Component{

    constructor(){
        super()
        this.state={
            buscar:"",

            loading: true,
            error:null,
            data:{
                results:[]
            },
        }
    }

    componentDidMount(){
        this.listaClientes();
        setInterval(this.listaClientes,5000);
    }
    
    listaClientes = async () =>{
        this.setState({loading:true, error:null});
        try {
            // const response = await fetch(`/api/clientes/${this.state.buscar}`);
            const response = await fetch(`/api/clientes`);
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
    }
    handleInput=(e)=>{ 
        this.setState({
            buscar: e.target.value,
            // [e.target.name]: e.target.value,
        });
    }

    render(){


        /* SI HUBO ERROR AL CARGAR LA DATA MOSTRAMOS EL ERROR */
        /* ================================================== */
        if(this.state.data.error){
            return `Error: ${this.state.error.message}`;
        }

        /* MOSTRAMOS UN PRE-LOAD AL CARGAAR LA DATA */
        /* ================================================== */
        if(this.state.loading === true && this.state.data=== undefined){
            return <PageLoading/>;
        }

        /* SI LA DATA AUN ESTA VACIA */
        /* ================================================== */
        if(this.state.data.results.length === 0 && this.state.data=== undefined){
            return (
                <div>
                    <h4>No se encontraron registros...</h4>
                    <Link className="btn btn-primary" to= "">Crear Nuevo Cliente</Link>
                </div>
            );
        }else{
            /* RENDERIZAMOS LA DATA FILTRADA */
            /* ================================================== */
            let filterClientes=this.state.data.results.filter ((cliente)=>{
                const ntd = cliente.NroTipoDocumento.toLowerCase().trim().replace(" ","");
                const rz = cliente.RazonSocial.toLowerCase().trim().replace(" ","");
                const cadena=ntd.concat(rz).replace(" ","");
                // console.log(cadena);
                return cadena.includes(this.state.buscar.toLocaleLowerCase().replace(" ",""))
            });

            return (
                <div className="container">
                    <div className="input-group mb-3">
                        <input type="text" className="form-control" placeholder="buscar por ruc o razón social" 
                        name="Buscar" onChange={this.handleInput} />
                        {/* <div className="input-group-append">
                            <button className="btn btn-outline-secondary" type="button" id="button-addon2">Buscar</button>
                        </div> */}
                    </div>
                    <div className="mb-2" align="right">
                        <Link className="btn btn-primary" to= "/nuevocliente">Nuevo Cliente</Link>
                    </div>         
                    <ClientesLista filterClientes={filterClientes} />
                </div>
                );
        }
            
    }
}

export default ClientesListaContainer;