import React from 'react';
import PageLoading from '../PageLoading';
// import ClientesLista from './ClientesLista';
import {Link} from 'react-router-dom';
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from 'match-sorter';
import Modal from '../clientes/ClienteModal';
// import Modal from '../Modal';
// import ProveedorEditar from './ProveedorEditar';
import OrdenCompraNueva from './OrdenCompraNueva';


class OrdenCompraLista extends React.Component{

    constructor(){
        super()
        this.state={
            buscar:"",
            modalIsOpen:false,

            loading: true,
            error:null,
            data:[],
            itemordencompra:{
                idordencompra:null,
                nomproveedor:'',
            },
        }
    }

    componentDidMount(){
        // console.log("cambio");
        this.listaOrdenesCompraPorSucursal();
        this.intervalId = setInterval(this.listaOrdenesCompraPorSucursal,5000);
    }

    componentWillUnmount(){
        clearInterval(this.intervalId);
    }
    
    listaOrdenesCompraPorSucursal = async () =>{
            this.setState({loading:true, error:null});
            try {
                // const response = await fetch(`/api/clientes/${this.state.buscar}`);
                const response = await fetch(`/api/ordenescompra/list/suc/278`,[]);
                const data = await response.json();
                //console.log(response.headers);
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

    handleOpenModal = (e) => {
        console.log("Nombre Proveedor: ",e.target.value);
        this.setState({
            modalIsOpen:true,
            itemproveedor:{
                ... this.state.itemproveedor,
                nomproveedor: e.target.value,
                idproveedor: e.target.id,
            }
        })
    }
  
    handleCloseModal = (e) => {
        this.setState({modalIsOpen:false})
    }

    handleClickNuevo = (e)=>{
        console.log('ingreso')
        this.setState({
            modalIsOpen:true,
            swPrincipal:1,
            itemproveedor:{
                ... this.state.itemproveedor,
                idproveedor: null,
            }
        })

    }

    acciones(f){
        return(
            <div align="center">
                <div className='mr-1'>
                    <button id={f.value} value={f.original.RazonSocial}  onClick={this.handleOpenModal} 
                    className="btn btn-outline-primary fas fa-eye"
                    title="Ver" />

                </div>
                <div className='mr-1'>
                    <button id={f.value} value={f.original.RazonSocial} onClick={this.handleOpenModal} 
                    className="btn btn-outline-danger fas fa-eye"
                    title="Anular"
                    />            
                </div>
            </div>
        )
    }

    render(){

        /* SI HUBO ERROR AL CARGAR LA DATA MOSTRAMOS EL ERROR */
        /* ================================================== */
        if(this.state.error){
            return `Error: ${this.state.error.message}`;
        }

        /* MOSTRAMOS UN PRE-LOAD AL CARGAAR LA DATA */
        /* ================================================== */
        if(this.state.loading === true && this.state.data[1] === undefined){
            return <PageLoading/>;
        }

        /* SI LA DATA AUN ESTA VACIA */
        /* ================================================== */
        if(this.state.data[1].length === 0 || this.state.data[1]=== undefined){
            return (
                    <div className="card text-center">
                        <div className="body p-4">
                            <p className="card-text">¡Aún no has creado tu primera orden de compra...!</p>
                            <button className="btn btn-primary" onClick={this.handleClickNuevo}>+ Nueva Orden de Compra</button>
                        </div>
                        <div className="card-footer text-muted">
                            <p className="card-text">Notas de Ayuda...</p>
                        </div>
                        <Modal  isOpen={this.state.modalIsOpen} onClose={this.handleCloseModal}
                                        title="NUEVO PROVEEDOR" >
                                        <OrdenCompraNueva onClose={this.handleCloseModal} listaOrdenesCompraPorSucursal={this.listaOrdenesCompraPorSucursal} sw="1"/>
                        </Modal>
                    </div>
            );
        }else{

            return (
                    <div className="m-5">
                            <div align ="right" className="mr-4 mb-2">
                                {/* <Link className="btn btn-primary " to= "/nuevocliente">+ Nuevo Cliente</Link> */}
                                <button 
                                className="btn btn-outline-primary" 
                                title="Nuevo Proveedor"
                                onClick={this.handleClickNuevo}>
                                    <i className="fa fa-user-plus"></i>    
                                </button>
                            </div>
                            <div>
                                <ReactTable
                                //  width='100%'   
                                data={this.state.data[1]}
                                filterable
                                defaultFilterMethod={(filter, row) =>
                                    String(row[filter.id]) === filter.value}
                                columns={[
                                    {
                                    columns: [
                                            {
                                                Header: "RUC Proveedor",
                                                id:"Ruc",
                                                // accessor: "NroTipoDocumento",
                                                width:'150',
                                                accessor: d => d.RucProveedor,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, { keys: ["RucProveedor"] }),
                                                filterAll: true,
                                                getProps: (state, rowInfo, column) => {
                                                    return {
                                                        style: {
                                                            background: rowInfo && rowInfo.row.Estado === 'Inactivo' ? '#FEEBEB' : null,
                                                        },
                                                    };
                                                },
                                            },
                                            
                                            {
                                                Header: "Proveedor",
                                                id:"NombreProveedor",
                                                // accessor: "NombreCliente",
                                                width:'600',
                                                accessor: d => d.NombreProveedor,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, { keys: ["NombreProveedor"] }),
                                                filterAll: true,
                                                getProps: (state, rowInfo, column) => {
                                                    return {
                                                        style: {
                                                            background: rowInfo && rowInfo.row.Estado === 'Inactivo' ? '#FEEBEB' : null,
                                                        },
                                                    };
                                                },
                                            },

                                            {
                                                Header: "Serie",
                                                id:"Serie",
                                                // accessor: "NombreCliente",
                                                width:'90',
                                                accessor: d => d.Serie,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, { keys: ["Serie"] }),
                                                filterAll: true,
                                                getProps: (state, rowInfo, column) => {
                                                    return {
                                                        style: {
                                                            background: rowInfo && rowInfo.row.Estado === 'Inactivo' ? '#FEEBEB' : null,
                                                        },
                                                    };
                                                },
                                            },

                                            {
                                                Header: "Número",
                                                id:"Numero",
                                                // accessor: "NombreCliente",
                                                width:'100',
                                                accessor: d => d.Numero,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, { keys: ["Numero"] }),
                                                filterAll: true,
                                                getProps: (state, rowInfo, column) => {
                                                    return {
                                                        style: {
                                                            background: rowInfo && rowInfo.row.Estado === 'Inactivo' ? '#FEEBEB' : null,
                                                        },
                                                    };
                                                },
                                            },

                                            {
                                                Header: "Fecha Emisión",
                                                id:"FechaEmision",
                                                // accessor: "NombreCliente",
                                                width:'120',
                                                accessor: d => d.FechaEmision,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, { keys: ["FechaEmision"] }),
                                                filterAll: true,
                                                getProps: (state, rowInfo, column) => {
                                                    return {
                                                        style: {
                                                            background: rowInfo && rowInfo.row.Estado === 'Inactivo' ? '#FEEBEB' : null,
                                                        },
                                                    };
                                                },
                                            },

                                            {
                                                Header: "Fecha Entrega",
                                                id:"FechaEntrega",
                                                // accessor: "NombreCliente",
                                                width:'120',
                                                accessor: d => d.FechaEntrega,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, { keys: ["FechaEntrega"] }),
                                                filterAll: true,
                                                getProps: (state, rowInfo, column) => {
                                                    return {
                                                        style: {
                                                            background: rowInfo && rowInfo.row.Estado === 'Inactivo' ? '#FEEBEB' : null,
                                                        },
                                                    };
                                                },
                                            },

                                            {
                                                Header: "Total",
                                                id:"Total",
                                                // accessor: "NombreCliente",
                                                width:'150',
                                                align: 'center',
                                                accessor: d => d.Total,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, { keys: ["Total"] }),
                                                filterAll: true,
                                                getProps: (state, rowInfo, column) => {
                                                    return {
                                                        style: {
                                                            background: rowInfo && rowInfo.row.Estado === 'Inactivo' ? '#FEEBEB' : null,
                                                        },
                                                    };
                                                },
                                            },

                                            {
                                                Header: "Estado",
                                                id:"Estado",
                                                accessor: "Estado",
                                                // headerClassName:'card-header bg-dark text-white',
                                                width:'150',
                                                getProps: (state, rowInfo, column) => {
                                                    return {
                                                        style: {
                                                            background: rowInfo && rowInfo.row.Estado === 'Inactivo' ? '#FEEBEB' : null,
                                                        },
                                                    };
                                                },
                                                filterMethod: (filter, row) =>{
                                                    if(filter.value==='Todos'){
                                                        return true;
                                                    }
                                                    if(filter.value==="Por Procesar"){
                                                        return row[filter.id]==='Por Procesar';
                                                    }
                                                    if(filter.value==="Precesada"){
                                                        return row[filter.id]==='Procesada';
                                                    }
                                                    if(filter.value==="Anulada"){
                                                        return row[filter.id]==='Anulada';
                                                    }
                                                },
                                                Filter: ({ filter, onChange }) =>
                                                    <select
                                                    onChange={event => onChange(event.target.value)}
                                                    style={{ width: "100%" }}
                                                    value={filter ? filter.value : "Todos"}
                                                    >
                                                        <option value="Todos">Todos</option>
                                                        <option value="Por Procesar">Por Procesar</option>
                                                        <option value="Procesadas">Procesadas</option>
                                                        <option value="Anulada">Anulada</option>
                                                    </select>
                                                    
                                                // filterAll: true
                                            },
                                            {
                                                Header: "Acciones",
                                                accessor: "IdProveedor",
                                                // headerClassName:'card-header bg-dark text-white',
                                                width:'150',
                                                filterable: false,
                                                Cell: (f) => {
                                                    return(
                                                        <div>
                                                                <button id={f.value} value={f.original.RazonSocial}  onClick={this.handleOpenModal} 
                                                                className="btn btn-outline-primary fas fa-eye mr-2"
                                                                title="Ver" />
                                            
                                                                <button id={f.value} value={f.original.RazonSocial} onClick={this.handleOpenModal} 
                                                                className="btn btn-outline-danger fas fa-calendar-times"
                                                                title="Anular"/>            
                                                        </div>
                                                    )                                            
                                                },
                                            },
                                            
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
                                // width='100%'                    
                                pageSizeOptions= {[5, 10, 20, 25, 50, 100]}
                                
                                />
                                {
                                    this.state.modalIsOpen && this.state.itemproveedor.idproveedor ?
                                    <Modal   isOpen={this.state.modalIsOpen} onClose={this.handleCloseModal}
                                        title={"MODIFICAR OC: " + this.state.itemproveedor.nomproveedor}  >
                                        {/* <ProveedorEditar idproveedor={this.state.itemproveedor.idproveedor} onClose={this.handleCloseModal}
                                        listaProveedores={this.listaProveedores}/> */}
                                    </Modal>
                                    :
                                    <Modal  isOpen={this.state.modalIsOpen} onClose={this.handleCloseModal}
                                        title="NUEVA ORDEN DE COMPRA" >
                                        <OrdenCompraNueva onClose={this.handleCloseModal} listaOrdenesCompraPorSucursal={this.listaOrdenesCompraPorSucursal}/>
                                    </Modal>

                                }
                            </div>
                        
                               
                    </div>
                );
        }
            
    }
}

export default OrdenCompraLista;