import React from 'react';
import {Link} from 'react-router-dom';
import PageLoading from './PageLoading';

class Clientes extends React.Component{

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
        this.listaClientes()
    }
    
    listaClientes = async () =>{
        this.setState({loading:true, error:null});
        try {
            const response = await fetch(`/api/clientes/`);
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

    handleChange=(e)=>{      
        this.setState({
            [e.target.name]: e.target.value,
        });
        
    }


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
                    <div className="mb-2" align="right">
                        <Link className="btn btn-primary" to= "/nuevocliente">Nuevo Cliente</Link>
                    </div>
                    <div className="input-group mb-3">
                        <input type="text" className="form-control" placeholder="ruc o razón social"
                        name="Buscar"
                        onChange={this.handleChange}
                        />
                        <div className="input-group-append">
                            <button className="btn btn-outline-secondary" type="button" id="button-addon2">Buscar</button>
                        </div>
                    </div>

                <div className="row">
                    <div className="col s8">
                        <table className="table">
                            <thead className="thead-dark">
                                <tr>
                                    <th scope="col">RUC</th>
                                    <th scope="col">Razon Social</th>
                                    <th  align="center">Acción</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    this.state.data.results.map(listaClientes=>{
                                        return(
                                            <tr key={listaClientes.NroTipoDocumento}>
                                                <td>{listaClientes.NroTipoDocumento}</td>
                                                <td>{listaClientes.RazonSocial}</td>
                                                <td>
                                                    <a href="#" class="badge badge-light">Detalle</a>
                                                    <a href="#" class="badge badge-light">Eliminar</a>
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
        )
    }
}

export default Clientes;