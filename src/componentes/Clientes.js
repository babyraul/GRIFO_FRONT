import React from 'react';

class Clientes extends React.Component{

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


    // listaClientesByFiltro(filtro){
    //     fetch(`/api/clientes/${filtro}`).then(res=>res.json())
    //     .then(data=>{
    //         this.setState({
    //             loading: true,
    //             error: null,
    //             clientes: data
    //         })
    //         console.log(this.state.clientes)
    //     })
    // }
    // listaClientes(){
    //     fetch(`/api/clientes/`).then(res=>res.json())
    //     .then(data=>{
    //         this.setState({clientes: data})
    //         console.log(this.state.clientes)
    //     })
    // }

    // getEmpleadoId(IdEmpleado){
    //     console.log(IdEmpleado)
    //     fetch(`/api/empleados/edit/${IdEmpleado}`).then(res=>res.json())
    //     .then(data=>{
    //         console.log(data)
    //     })
        
    // }

    render(){
        if(this.state.error){
            return `Error: ${this.state.error.message}`;
        }
        return(
            <div className="container">
                <div className="row">
                    <div className="col s8">
                        <table>
                            <thead>
                                <tr>
                                    <th>RUC</th>
                                    <th>Razon Social</th>
                                    <th>Acción</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    this.state.data.results.map(listaClientes=>{
                                        return(
                                            <tr key={listaClientes.NroTipoDocumento}>
                                                <td>{listaClientes.RazonSocial}</td>
                                                <td>
                                                    <button >
                                                        Editar
                                                    </button>
                                                    <a href="/api/empleados/edit/"> 
                                                       edit
                                                    </a>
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