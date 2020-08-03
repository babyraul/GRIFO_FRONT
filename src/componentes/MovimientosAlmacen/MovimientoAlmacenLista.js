import React from 'react';
import PageLoading from '../PageLoading';
// import ClientesLista from './ClientesLista';
import {Link} from 'react-router-dom';
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from 'match-sorter';
import Modal from '../clientes/ClienteModal';
// import Modal from '../Modal';
import MovimientoAlmacenEditar from './MovimientoAlmacenEditar';
import { BotonEditar, BotonDelete, BotonAdd, BotonLetras, BotonProcesarPequeno, BotonPDFpequeno } from '../Plantillas/Botones';
import swal from "sweetalert";

import SelectAlmacenes from "./selectAlmacenes";

// para generar reporte en pdf
import ModalPDF from '../Compras/Reportes/modalPDF';
import VisorPDF from '../Compras/Reportes/visorPDF'
import ReporteMA from './Reportes/RptMA'

// import { PDFDownloadLink } from '@react-pdf/renderer';

import "../Plantillas/Estilos.css"

class MovimientoAlmacenLista extends React.Component{

    constructor(){
        super()
        this.state={
            buscar:"",
            modalIsOpen:false,
            modalIsOpenPDF:false,
            accion: '',
            nroMA_Seleccionado:'',

            loading: true,
            error:null,
            dataLista:[],
            dataAlmacenes: [],
            IdAlmacen: -1,
            itemmovimientoalmacen:{
                idmovimientoalmacen:null,
                nroserie:'',
            },


            itemproveedor:{
                nomproveedor: '',
                idproveedor: null,
            },

            cabma: {},
            detma: []
        }
    }

    componentDidMount(){
       //debugger
        this.inicio();
    }

    inicio = async ()=>{
        await this.listaAlmacenes();
        await this.listaMovimientosAlmacenPorAlmacen(this.state.IdAlmacen);
    }

    handleChangeAlmacenes = async (e) => {
        this.setState({
            IdAlmacen: e.target.value,
        });
        this.listaMovimientosAlmacenPorAlmacen(e.target.value);
    };


    componentWillUnmount(){
        clearInterval(this.intervalId);
    }
    
    listaAlmacenes= async ()=>{
       //debugger
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch("/api/almacenes/AlmacenBySucursal");
            const data = await response.json();
            this.setState({
                loading: false,
                dataAlmacenes: data.results,
                IdAlmacen: data.results[0].IdAlmacen
            });
        } catch (error) {
            this.setState({ loading: false, error: error });
        }
    }

    handleClickNuevo = async (e)=>{
        console.log('ingreso')
        // await this.crearOrdenCompra();
        this.setState({
            modalIsOpen:true,
            swPrincipal:1,
            accion: 'Nuevo',
        })

    }

    cambiarAccion = (a) =>{
        this.setState({
            accion:a
        })
    }
    handleClickEditar = async (reg)=>{
        // console.log('ingreso')
        // await this.crearOrdenCompra();
        this.setState({
            modalIsOpen:true,
            swPrincipal:1,
            accion: 'Editar',
            // nroOC_Seleccionado: reg.Numero, 
            
            itemmovimientoalmacen:{
                idmovimientoalmacen: reg.IdMovimientoAlmacen,
                nroserie: reg.Numero,
            },
        })

    }

    crearOrdenCompra = async () => {
        try {
            const config = {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    IdOrdenCompra: '1',
                    FechaRegistro: null,
                    FechaEmision:null,
                    FechaEntrega: null,
                    Serie: null,
                    Numero: null,
                    IdMoneda: null,
                    TipoCambio: null,
                    IdUsuario: null,
                    IdSucursal: '1',
                    Estado: 'Por Procesar',
                    IdAlmacen: null,
                    Glosa: null,
                    IdProveedor : null,             
                })
            };
           //debugger
            const response = await fetch(`/api/ordenescompra/add/`, config);
            const rpta = await response.json();
            this.setState({
                itemordencompra: {
                    idordencompra: rpta[0][0][0].estado
                }
            })
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    };

    listaMovimientosAlmacenPorAlmacen = async (id) =>{
       //debugger
            this.setState({loading:true, error:null});
            try {
                const response = await fetch(`/api/movimientosalmacen/list/${id}`);
                const data = await response.json();
                //console.log(response.headers);
                this.setState({
                    loading: false,
                    dataLista: data,
                });
            }catch(error){
                this.setState({
                    loading: false,
                    error: error,
                });
            }
           //debugger
    }

    handleInput=(e)=>{ 
        this.setState({
            buscar: e.target.value,
            // [e.target.name]: e.target.value,
        });
    }

    ClickAnularMA = (reg) =>{
        swal({
            title: 'Cuidado...! ',
            text: `Desea Anular el registro Nro: ${reg.Numero}?`,
            icon:'error',
            buttons: [
                'No',
                'Si'
              ],
        }).then((isConfirm)=>{
            if(isConfirm){
                this.anularMA(reg);
            }
        })
    }

    anularMA = async (reg) =>{
        try {
           //debugger
            const config = {
                method: 'PUT',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    IdMovimientoAlmacen: reg.IdMovimientoAlmacen,
                    Estado: 'Anulado',
                })
            };
           //debugger
            const res = await fetch(`/api/movimientosalmacen/actualizarestado/`, config);
            const rpta = await res.json();

            if(rpta.respuesta === 'Ok') // actualizó correctamente
            {
                await this.listaMovimientosAlmacenPorAlmacen(this.state.IdAlmacen);
                swal({
                    title: 'Atención..!',
                    text: `Se Anuló correctamente...`,
                    icon:'success'
                })
            }else{
                swal({
                    title: 'Atención..!',
                    text: `Error al Anular el Movimiento de Almacén...`,
                    icon:'error'
                })
            }
            
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    }

    ClickProcesarMA = (reg) =>{
        swal({
            title: 'Atención...! ',
            text: `Está seguro de Procesar?`,
            icon:'info',
            buttons: [
                'No',
                'Si'
              ],
        }).then((isConfirm)=>{
            if(isConfirm){
                this.ProcesarMA(reg)
            }else{
                swal({
                    title:'No hacer nada'
                })
            }
        })
    }

    ProcesarMA = async (reg) => {
        try {
           //debugger
            const config = {
                method: 'PUT',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    IdMovimientoAlmacen: reg.IdMovimientoAlmacen,
                    IdTipoStock: parseInt(reg.IdTipoDocumentoSunat) == 1 ? 2 : 1, //IdTipoDocumentoSunat = 1 vale de retiro
                    IdTipoMovimientoAlmacen: reg.IdTipoMovimientoAlmacen, 
                })
            };
           //debugger
            const res = await fetch(`/api/movimientosalmacen/actualizarstocks/`, config);
            const rpta = await res.json();

            if(rpta[0][0][0].estado === 'Actualizado') // actualizó correctamente
            {
                await this.listaMovimientosAlmacenPorAlmacen(this.state.IdAlmacen);
                swal({
                    title: 'Atención..!',
                    text: `Se procesó correctamente...`,
                    icon:'success'
                })
            }else{
                swal({
                    title: 'Atención..!',
                    text: `Error al Procesar el Movimiento de Almacèn...`,
                    icon:'error'
                })
            }
            
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }


    }

    handleOpenModal = (e) => {
        console.log("Nombre Proveedor: ",e.target.value);
        this.setState({
            modalIsOpen:true,
            accion:'Nuevo',
            itemproveedor:{
                ... this.state.itemproveedor,
                nomproveedor: e.target.value,
                idproveedor: e.target.id,
            }
        })
    }
  
    handleCloseModal = (e) => {
       //debugger
        this.setState({
            modalIsOpen:false
        })
    }
    handleCloseModalPDF = (e) => {
       //debugger
        this.setState({
            modalIsOpenPDF:false
        })
    }
    handleOpenModalPDF = async (reg) => {
       //debugger
        await this.cabeceraMA(reg.IdMovimientoAlmacen)
        await this.detalleMA(reg.IdMovimientoAlmacen)
       //debugger
        this.setState({
            modalIsOpenPDF:true,
            nroMA_Seleccionado: reg.Numero, 
            itemmovimientoalmacen:{
                idmovimientoalmacen: reg.IdMovimientoAlmacen,
                nroserie: reg.Numero,
            },
        })
        
        // return (
        //     <ModalPDF>
        //         <OC/>
        //     </ModalPDF>
        // )
        //ModalPDF({children: <OC/>})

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
    GenerarPDF = ()=>{
        ////debugger
        // const ref = React.createRef();

        // return (
        //     <div>
        //         <PDF targetRef={ref} filename="ejemplo.pdf">
        //             {({ toPdf }) => <button onClick={toPdf}>Generate Pdf</button>}
        //         </PDF>
        //         <RptListaOC ref={ref}/>
        //     </div>
        // )
    }

    cabeceraMA = async (idma) =>{
        try {
           //debugger
            const response = await fetch(`/api/movimientosalmacen/item/${idma}`);
            const regma = await response.json();
            this.setState({
              cabma: regma[1][0]
            })
            console.log("cabecera", this.state.cabma)
      
        }catch(error){
            console.error(error);
        }
      }
      
      detalleMA = async (idma) =>{
        try {
           //debugger
            const response = await fetch(`/api/movimientosalmacen/detallema/${idma}`);
            const data = await response.json();
            console.log("detalle", data[1])
            this.setState({
              detma: data[1]
            })
      
        }catch(error){
            console.error(error);
            return null
        }
      }
    render(){
       //debugger
        /* SI HUBO ERROR AL CARGAR LA DATA MOSTRAMOS EL ERROR */
        /* ================================================== */
        if(this.state.error){
            return `Error: ${this.state.error.message}`;
        }

        /* MOSTRAMOS UN PRE-LOAD AL CARGAAR LA DATA */
        /* ================================================== */
        if(this.state.loading === true && this.state.dataLista[1] === undefined){
            return <PageLoading/>;
        }

        /* SI LA DATA AUN ESTA VACIA */
        /* ================================================== */
        // if(this.state.dataLista[1].length === 0 || this.state.dataLista[1]=== undefined){
        //     return (
        //             <div className="card text-center">
        //                 <div className="body p-4">
        //                     <p className="card-text">¡Aún no has creado tu primer movimiento de Almacén...!</p>
        //                     <BotonLetras type="button" onClick={this.handleClickNuevo}>+ Nuevo Movimiento</BotonLetras>
        //                 </div>
        //                 <div className="card-footer text-muted">
        //                     <p className="card-text">Notas de Ayuda...</p>
        //                 </div>
        //                 <Modal  isOpen={this.state.modalIsOpen} onClose={this.handleCloseModal}
        //                         title="NUEVA ORDEN DE COMPRA" >
        //                         {/* <OrdenCompraEditar 
        //                             onClose={this.handleCloseModal} 
        //                             listaOrdenesCompraPorSucursal={this.listaOrdenesCompraPorSucursal} 
        //                             accion={this.state.accion}
        //                             itemordencompra = {this.state.itemordencompra}
        //                         /> */}
        //                 </Modal>
        //             </div>
        //     );
        // }else{

            return (
                    <div className="m-5">
                            <div className="d-flex justify-content-between mb-2">
                                <SelectAlmacenes data = {this.state.dataAlmacenes} width="20%" onChange = {this.handleChangeAlmacenes}/>
                                <BotonAdd 
                                    title="Nueva Movimiento"
                                    type="button"
                                    onClick={this.handleClickNuevo}>
                                </BotonAdd>
                            </div>
                            <div>
                                <ReactTable
                                //  width='100%'   
                                data={this.state.dataLista[1]}
                                filterable
                                defaultFilterMethod={(filter, row) =>
                                    String(row[filter.id]) === filter.value}
                                columns={[
                                    {
                                    columns: [
                                        {
                                            Header: "Acciones",
                                            accessor: "IdMovimientoAlmacen",
                                            // headerClassName:'card-header bg-dark text-white',
                                            width:'230',
                                            filterable: false,
                                            Cell: (f) => {
                                                if(!f){
                                                    return null
                                                }
                                                return(
                                                    <div align='rigth'>
                                                            <BotonEditar 
                                                                className="mr-2"
                                                                id={f.value} 
                                                                value={f.original.RazonSocial}  
                                                                disabled={f.original.Estado=='Procesado'? true:false}
                                                                onClick={
                                                                    ()=>{
                                                                        this.handleClickEditar(f.original)
                                                                    }
                                                                } 
                                                                title="Editar" 
                                                            />
                                        
                                                            {/* <BotonProcesarPequeno 
                                                                id={f.value} 
                                                                value={f.original.RazonSocial} 
                                                                onClick={
                                                                    ()=>{
                                                                        this.handleClickProcesarOC(f.original)
                                                                    }
                                                                } 
                                                                title="Procesar Orden de Compra"
                                                            />             */}
                                                            <BotonPDFpequeno  
                                                                className="mr-2"
                                                                onClick={
                                                                    ()=>{
                                                                        this.handleOpenModalPDF(f.original)
                                                                    }
                                                                }
                                                                title="Descargar PDF"
                                                            /> 

                                                            <BotonProcesarPequeno 
                                                                className="mr-2"
                                                                title= "procesar"
                                                                hidden={f.original.Estado=='Procesado'? true:false}
                                                                onClick={
                                                                    ()=>{
                                                                        this.ClickProcesarMA(f.original)
                                                                    }
                                                                } 
                                                            />
                                                            <BotonDelete 
                                                                id={f.value} 
                                                                className="mr-2"
                                                                value={f.original.RazonSocial} 
                                                                hidden={f.original.Estado=='Procesado'? true:false}
                                                                onClick={
                                                                    ()=>{
                                                                        this.ClickAnularMA(f.original)
                                                                    }
                                                                } 
                                                                title="Anular"
                                                            />
    
                                                            {/* <PDF/> */}
                                                    </div>
                                                )                                            
                                            },
                                        },

                                        {
                                            Header: "Estado",
                                            id:"Estado",
                                            accessor: "Estado",

                                            // headerClassName:'card-header bg-dark text-white',
                                            width:'150',
                                            Cell: row => <div style={{ textAlign: "center" }}>{row.value}</div>,

                                            getProps: (state, rowInfo, column) => {
                                                return {
                                                    style: {
                                                        background: rowInfo && rowInfo.row.Estado === 'Por Procesar' ? '#FEEBEB' : null,
                                                    },
                                                };
                                            },
                                            filterMethod: (filter, row) =>{
                                                if(filter.value==='Todos'){
                                                    return true;
                                                }
                                                if(filter.value==="Sin Procesar"){
                                                    return row[filter.id]==='Sin Procesar';
                                                }
                                                if(filter.value==="Procesado"){
                                                    return row[filter.id]==='Procesado';
                                                }
                                            },
                                            Filter: ({ filter, onChange }) =>
                                                <select
                                                onChange={event => onChange(event.target.value)}
                                                style={{ width: "100%" }}
                                                value={filter ? filter.value : "Todos"}
                                                
                                                >
                                                    <option value="Todos">Todos</option>
                                                    <option value="Sin Procesar">Sin Procesar</option>
                                                    <option value="Procesado">Procesado</option>
                                                </select>
                                                
                                            // filterAll: true
                                        },
                                        {
                                            Header: "Tipo",
                                            id:"NomTipoMovimiento",
                                            // accessor: "NroTipoDocumento",
                                            width:'110',
                                            accessor: d => d.NomTipoMovimiento,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["NomTipoMovimiento"] }),
                                            filterAll: true,
                                            getProps: (state, rowInfo, column) => {
                                                return {
                                                    style: {
                                                        background: rowInfo && rowInfo.row.Estado === 'Por Procesar' ? '#FEEBEB' : null,
                                                        textAlign: "center"
                                                    },
                                                };
                                            },
                                        },
                                        
                                        {
                                            Header: "Transacción",
                                            id:"NomTipoTransaccion",
                                            // accessor: "NombreCliente",
                                            width:'200',
                                            accessor: d => d.NomTipoTransaccion,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["NomTipoTransaccion"] }),
                                            filterAll: true,
                                            getProps: (state, rowInfo, column) => {
                                                return {
                                                    style: {
                                                        background: rowInfo && rowInfo.row.Estado === 'Por Procesar' ? '#FEEBEB' : null,
                                                    },
                                                };
                                            },
                                        },

                                        {
                                            Header: "Código",
                                            id:"Numero",
                                            // accessor: "NombreCliente",
                                            width:'130',
                                            accessor: d => d.Numero,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["Numero"] }),
                                            filterAll: true,
                                            getProps: (state, rowInfo, column) => {
                                                return {
                                                    style: {
                                                        background: rowInfo && rowInfo.row.Estado === 'Por Procesar' ? '#FEEBEB' : null,
                                                    },
                                                };
                                            },
                                        },

                                            // {
                                            //     Header: "Serie",
                                            //     id:"Serie",
                                            //     // accessor: "NombreCliente",
                                            //     width:'90',
                                            //     accessor: d => d.Serie,
                                            //     filterMethod: (filter, rows) =>
                                            //         matchSorter(rows, filter.value, { keys: ["Serie"] }),
                                            //     filterAll: true,
                                            //     getProps: (state, rowInfo, column) => {
                                            //         return {
                                            //             style: {
                                            //                 background: rowInfo && rowInfo.row.Estado === 'Por Procesar' ? '#FEEBEB' : null,
                                            //             },
                                            //         };
                                            //     },
                                            // },


                                            {
                                                Header: "Fecha Movimiento",
                                                id:"FechaMovimiento",
                                                // accessor: "NombreCliente",
                                                width:'130',
                                                accessor: d => d.FechaMovimiento,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, { keys: ["FechaMovimiento"] }),
                                                filterAll: true,
                                                getProps: (state, rowInfo, column) => {
                                                    return {
                                                        style: {
                                                            background: rowInfo && rowInfo.row.Estado === 'Por Procesar' ? '#FEEBEB' : null,
                                                            textAlign: "center"
                                                        },
                                                    };
                                                },
                                            },

                                            {
                                                Header: "Descripción",
                                                id:"Glosa",
                                                // accessor: "NombreCliente",
                                                width:'200',
                                                accessor: d => d.Glosa,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, { keys: ["Glosa"] }),
                                                filterAll: true,
                                                getProps: (state, rowInfo, column) => {
                                                    return {
                                                        style: {
                                                            background: rowInfo && rowInfo.row.Estado === 'Por Procesar' ? '#FEEBEB' : null,
                                                            textAlign: "center"
                                                        },
                                                    };
                                                },
                                            },

                                            // {
                                            //     Header: "Total",
                                            //     id:"Total",
                                            //     // accessor: "NombreCliente",
                                            //     width:'150',
                                            //     align: 'center',
                                            //     accessor: d => d.Total,
                                            //     filterMethod: (filter, rows) =>
                                            //         matchSorter(rows, filter.value, { keys: ["Total"] }),
                                            //     filterAll: true,
                                            //     getProps: (state, rowInfo, column) => {
                                            //         return {
                                            //             style: {
                                            //                 background: rowInfo && rowInfo.row.Estado === 'Por Procesar' ? '#FEEBEB' : null,
                                            //                 textAlign: "right"
                                            //             },
                                            //         };
                                            //     },
                                            // },

                                            
                                            
                                        ]
                                    },
                                ]}
                                
                                defaultPageSize={10}
                                // showPagination={false}
                                //pageSize={10}
                                className="-striped -highlight"
                                // Text de paginación
                                showPageJump ={false}
                                previousText= 'Anterior'
                                nextText= 'Siguiente'
                                loadingText= 'Cargando...'
                                noDataText= 'No se encontraron registros'
                                pageText= 'Página'
                                ofText= 'de'
                                rowsText= 'filas'    
                                // width='100%'  
                                style={{
                                    width: "100%",
                                    fontSize: "15px"
                                }}                  
                                pageSizeOptions= {[5, 10, 20, 25, 50, 100]}
                                
                                />
                                {
                                    this.state.modalIsOpen && this.state.accion == 'Editar' ?
                                    <Modal   isOpen={this.state.modalIsOpen} onClose={this.handleCloseModal} width='900px'
                                        title={`MODIFICAR: ${this.state.itemmovimientoalmacen.nroserie}` }  >
                                        <MovimientoAlmacenEditar 
                                                onClose={this.handleCloseModal} 
                                                cambiarAccion={this.cambiarAccion}
                                                listaMovimientosAlmacenPorAlmacen={this.listaMovimientosAlmacenPorAlmacen} 
                                                accion={this.state.accion}
                                                itemmovimientoalmacen = {this.state.itemmovimientoalmacen}
                                                IdAlmacen = {this.state.IdAlmacen}
                                        />
                                    </Modal>
                                    :
                                    <Modal  isOpen={this.state.modalIsOpen} onClose={this.handleCloseModal} width='900px'
                                        title="Nuevo Movimiento de Almacen" >
                                        <MovimientoAlmacenEditar 
                                                onClose={this.handleCloseModal} 
                                                cambiarAccion={this.cambiarAccion}
                                                listaMovimientosAlmacenPorAlmacen={this.listaMovimientosAlmacenPorAlmacen} 
                                                accion={this.state.accion}
                                                itemmovimientoalmacen = {this.state.itemmovimientoalmacen}
                                                IdAlmacen = {this.state.IdAlmacen}
                                        />
                                    </Modal>
                                    
                                }
                                {
                                    this.state.modalIsOpenPDF &&
                                    <ModalPDF  isOpen={this.state.modalIsOpenPDF} onClose={this.handleCloseModalPDF} width='900px'
                                        title="Visor PDF">
                                        <VisorPDF fileName={`${this.state.nroMA_Seleccionado}.pdf`}>
                                            <ReporteMA itemma = {this.state.itemmovimientoalmacen} cabma={this.state.cabma} detma={this.state.detma}/>
                                        </VisorPDF>
                                    </ModalPDF>
                                }
                            </div>
                        
                               
                    </div>
                );
        // }
            
    }
}

export default MovimientoAlmacenLista;