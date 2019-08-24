import React from 'react';
import PageLoading from './PageLoading';
import ClientesLista from './ClientesLista';
import {Link} from 'react-router-dom';
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from 'match-sorter';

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
        console.log("cambio");
        this.listaClientes();
        setInterval(this.listaClientes,5000);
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
                    <div className="card text">
                        <div className="card-header bg-dark text-white text-center">Lista de Clientes</div>
                        <div className="card-body m-1">
                            <div align ="right">
                                <Link className="btn btn-primary " to= "/nuevocliente">+ Nuevo Cliente</Link>
                            </div>
                            <div>
                                <ReactTable
                                data={this.state.data.results}
                                filterable
                                defaultFilterMethod={(filter, row) =>
                                    String(row[filter.id]) === filter.value}
                                columns={[
                                    {
                                    columns: [
                                            {
                                                Header: "Código",
                                                id:"NroTipoDocumento",
                                                accessor: "NroTipoDocumento",
                                                width:150,
                                                headerClassName:'card-header bg-dark text-white',
                                                accessor: d => d.NroTipoDocumento,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, { keys: ["NroTipoDocumento"] }),
                                                filterAll: true
                                            },
                                            
                                            {
                                                Header: "Cliente",
                                                id:"NombreCliente",
                                                accessor: "NombreCliente",
                                                headerClassName:'card-header bg-dark text-white',
                                                width:500,
                                                accessor: d => d.NombreCliente,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, { keys: ["NombreCliente"] }),
                                                filterAll: true
                                            },

                                            {
                                                Header: "Dirección",
                                                id:"Direccion",
                                                accessor: "Direccion",
                                                headerClassName:'card-header bg-dark text-white',
                                                accessor: d => d.Direccion,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, { keys: ["Direccion"] }),
                                                filterAll: true
                                            },
                                            {
                                                Header: "Acciones",
                                                accessor: "IdCliente",
                                                headerClassName:'card-header bg-dark text-white',
                                                width:150,
                                                Cell: (f) => {
                                                    return (
                                                        <div align="center">
                                                            <a href={`/cliente/${f.value}/editar`} className="badge badge-light">Ver Detalle</a>
                                                            <a href="#" className="badge badge-light">Eliminar</a>
                                                        </div>
                                                    );
                                                },
                                            },
                                            // {
                                            //     Header: "Check",
                                            //     accessor: "IdCliente",
                                            //     headerClassName:'card-header bg-dark text-white',
                                            //     width:150,
                                            //     Cell: () => {
                                            //         return (
                                            //             <div align="center">
                                            //                 <input type="checkbox" />
                                            //             </div>
                                            //         );
                                            //     },
                                            // },
                                        ]
                                    },
                                ]}
                                 defaultPageSize={10}
                                //pageSize={10}
                                className="-striped -highlight"
                                // Text de paginación
                                previousText= 'Anterior'
                                nextText= 'Siguiente'
                                loadingText= 'Cargando...'
                                noDataText= 'No se encontraron registros'
                                pageText= 'Página'
                                ofText= 'de'
                                rowsText= 'filas'                        
                                pageSizeOptions= {[5, 10, 20, 25, 50, 100]}
                                
                                />
                            </div>
                        </div>
                    </div>
                );
        }
            
    }
}

export default ClientesListaContainer;