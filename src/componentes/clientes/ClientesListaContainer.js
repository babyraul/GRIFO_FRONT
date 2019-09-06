import React from 'react';
import PageLoading from './PageLoading';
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
        console.log("cambio");
    }

    componentWillUnmount(){
        //clearInterval(this.interval);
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
        if(this.state.error){
            return `Error: ${this.state.error.message}`;
        }

        /* MOSTRAMOS UN PRE-LOAD AL CARGAAR LA DATA */
        /* ================================================== */
        if(this.state.loading === true && this.state.data=== undefined){
            return <PageLoading/>;
        }

        /* SI LA DATA AUN ESTA VACIA */
        /* ================================================== */
        if(this.state.data.results.length === 0 || this.state.data=== undefined){
            return (
                    <div className="card text-center">
                        <div className="card-header bg-dark text-white">Lista de Clientes</div>
                        <div className="body p-4">
                            <p className="card-text">¡Aún no has creado tu primer cliente...!</p>
                            <Link className="btn btn-primary" to= "/nuevocliente">+ Nuevo Cliente</Link>
                        </div>
                        <div className="card-footer text-muted">
                            <p className="card-text">Notas de Ayuda...</p>
                        </div>
                    </div>
            );
        }else{
            /* RENDERIZAMOS LA DATA FILTRADA */
            /* ================================================== */
            let filterClientes=this.state.data.results.filter ((cliente)=>{
                const ntd = cliente.NroTipoDocumento.toLowerCase().trim().replace(" ","");
                const rz = cliente.NombreCliente? cliente.NombreCliente.toLowerCase().trim().replace(" ",""):"";
                const cadena=ntd.concat(rz).replace(" ","");
                // console.log(cadena);
                return cadena.includes(this.state.buscar.toLocaleLowerCase().replace(" ",""))
            });

            return (
                <div className="container">
                    <div className="card text-center">
                        <div className="card-header bg-dark text-white text-center">Lista de Clientes</div>
                        <div className="card-body m-2">
                            <input type="text" className="form-control" placeholder="buscar por código o nombre del cliente" 
                                name="Buscar" onChange={this.handleInput} />
                                <div align ="right">
                                    <Link className="btn btn-primary " to= "/nuevocliente">+ Nuevo Cliente</Link>
                                </div>
                            <ClientesLista filterClientes={filterClientes} />
                        </div>
                        <div className="card-footer text-muted">
                            <p className="card-text">Consultas...</p>
                        </div>
                    </div>
                </div>
                );
        }
            
    }
}

export default ClientesListaContainer;