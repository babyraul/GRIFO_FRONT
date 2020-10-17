import React from "react"
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from "match-sorter";
import ReactExport from "react-data-export";
import BotonesAccion from "./BotonesAccion"
import Modal from '../clientes/ClienteModal';
import NotasCDFormController from "./NotasCDFormController"
import swal from "sweetalert"

// para generar reporte en pdf
import ModalPDF from '../Compras/Reportes/modalPDF'
import VisorPDF from '../Compras/Reportes/visorPDF'
import ReporteNC from './Reportes/RptNC'

import PageLoading from '../PageLoading';




class NotasCDList extends React.Component {
    constructor(){
        super()
        this.state={
            modalIsOpen:false,
            accion: "",

            cabnc: [],
            detnc: [],
            modalIsOpenPDF:false,
        }
    }
    
    handleOpenModal = (e) => {
        // console.log("Nombre Proveedor: ",e.target.value);
        this.setState({
            modalIsOpen:true,
            accion:'Nuevo',
        })
    }

    handleSendSUNAT = async (rowsel) => {
        await this.props.sendxml(rowsel.IdRegistroVenta)
    }

    handleDelete = (e) => {
        swal({
            title: 'Atención..!',
            text: `Registro Eliminado`,
            icon:'error'
        })
    }

    handleCloseModal = (e) => {
        this.setState({
            modalIsOpen:false
        })
    }

    handleCloseModalPDF = (e) => {
        this.setState({
            modalIsOpenPDF:false
        })
    }

    handleOpenModalPDF = async (reg) => {
        await this.NotaCD(reg.IdRegistroVenta)
        // await this.detalleNCD(reg.IdRegistroVenta)
        this.setState({
            modalIsOpenPDF:true
        })
    }

    NotaCD = async (idrv) =>{
        try {
            debugger
            const response = await fetch(`/api/notascd/item/${idrv}`);
            const reg = await response.json();
            const cnc = reg[0]
            const dnc = reg[1]
            this.setState({
              cabnc: cnc[0],
              detnc: dnc 
            })
            console.log("cabecera", this.state.cabncd)
      
        }catch(error){
            console.error(error);
        }
    }
      
    // detalleNCD = async (idrv) =>{
    //     try {
    //        //debugger
    //         const response = await fetch(`/api/movimientosalmacen/detallema/${idrv}`);
    //         const data = await response.json();
    //         console.log("detalle", data[1])
    //         this.setState({
    //           detncd: data[1]
    //         })
      
    //     }catch(error){
    //         console.error(error);
    //         return null
    //     }
    // }

    render() {
        /* SI HUBO ERROR AL CARGAR LA DATA MOSTRAMOS EL ERROR */
        /* ================================================== */
        if(this.props.error){
            return `Error: ${this.state.error.message}`;
        }

        /* MOSTRAMOS UN PRE-LOAD AL CARGAAR LA DATA */
        /* ================================================== */
        if(this.props.loading === true){
            return <PageLoading/>;
        }
        /* SI LA DATA AUN ESTA VACIA */
        /* ================================================== */
        debugger
        if(this.props.dataNotasCD.length === 0 || this.props.dataNotasCD === undefined){
            return (
                    <div className="card text-center">
                        <div className="body p-4">
                            <p className="card-text">¡Aún no has creado una Nota de Crédito...!</p>
                            <button className="btn btn-success" onClick={this.handleOpenModal}>+ Nueva Nota de Crédito</button>
                        </div>
                        
                        <Modal  isOpen={this.state.modalIsOpen} onClose={this.handleCloseModal} width='900px'
                                title={`REGISTRO DE NOTA DE CRÉDITO` }  >
                            <NotasCDFormController 
                                    onClose={this.handleCloseModal} 
                                    dataTipoNCD = {this.props.dataTipoNCD}
                                    getListaNotasCD = {this.props.getListaNotasCD}
                            />
                        </Modal>
                    </div>
            );
        }else{
            return (
                <div> 
                    {/* Lista de Notas de Crédito y Débito */}
                    <div className="d-flex justify-content-end">
                        <button 
                                className="btn btn-success fas fa-plus-square mb-2" 
                                title="nuevo"
                                onClick={this.handleOpenModal}
                        ></button>
                    </div>
                    <ReactTable
                        data={this.props.dataNotasCD}
                        filterable
                        defaultFilterMethod={(filter, row) =>
                            String(row[filter.id]) === filter.value}
                        columns={[
                            {
                                Header: "Acciones",
                                accesor: "opciones",
                                width: 230,
                                Cell: f => {
                                    return (
                                            <BotonesAccion
                                                onclickSendSUNAT = {this.handleSendSUNAT}
                                                onclickDelete = {this.handleDelete}
                                                rowsel = {f.original}
                                                downloadPDF = {this.handleOpenModalPDF}
                                            />
                                    )
                                }
                            },
                            {
                                Header: "Estado",
                                id: "Estado",
                                accessor: d => d.Estado,
                                filterMethod: (filter, rows) =>
                                    matchSorter(rows, filter.value, { keys: ["Estado"] }),
                                filterAll: true
                            },
                            {
                                Header: "Tipo NC",
                                id: "DescripcionTipoNCD",
                                accessor: d => d.DescripcionTipoNCD,
                                filterMethod: (filter, row) =>
                                    row[filter.id].startsWith(filter.value) &&
                                    row[filter.id].endsWith(filter.value)
                            },
                            {
                                Header: "Serie NC",
                                accessor: "SerieCD",
                                filterMethod: (filter, row) =>
                                    row[filter.id].startsWith(filter.value) &&
                                    row[filter.id].endsWith(filter.value)
                            },
                            {
                                Header: "Número NC",
                                id: "NumeroCD",
                                accessor: d => d.NumeroCD,
                                filterMethod: (filter, rows) =>
                                    matchSorter(rows, filter.value, { keys: ["NumeroCD"] }),
                                filterAll: true
                            },
                            {
                                Header: "Fecha Emisión",
                                accessor: "FechaEmision"
                            },
                            {
                                Header: "Serie CE",
                                accessor: "SerieCE",
                                filterMethod: (filter, row) =>
                                    row[filter.id].startsWith(filter.value) &&
                                    row[filter.id].endsWith(filter.value)
                            },
                            {
                                Header: "Número CE",
                                id: "NumeroCE",
                                accessor: d => d.NumeroCE,
                                filterMethod: (filter, rows) =>
                                    matchSorter(rows, filter.value, { keys: ["NumeroCE"] }),
                                filterAll: true
                            },
                            
                        ]}
                        defaultPageSize={10}
                        className="-striped -highlight"
                        SubComponent={row => {
                            if(row.original.Codigo){
                                return (
                                    <div className="alert alert-success p-3" width="70%">
                                        {row.original.Codigo ? `Código: ${row.original.Codigo} :::::: Descripción: ${row.original.DescripcionCodigo} ` : ``}
                                    </div>
                                )
                            }else{
                                return null
                            }
                          }}
                    />

                    <Modal isOpen={this.state.modalIsOpen} onClose={this.handleCloseModal} width='900px'
                        title={`REGISTRO DE NOTA DE CRÉDITO` }  >
                        <NotasCDFormController 
                                onClose={this.handleCloseModal} 
                                dataTipoNCD = {this.props.dataTipoNCD}
                                getListaNotasCD = {this.props.getListaNotasCD}
                                sendxml = {this.props.sendxml}
                        />
                    </Modal>

                    <ModalPDF  
                            isOpen={this.state.modalIsOpenPDF} 
                            onClose={this.handleCloseModalPDF} 
                            width='900px'
                            title="Visor PDF"
                    >        
                            <VisorPDF fileName={`Reporte_NC.pdf`}>
                                <ReporteNC 
                                    // itemordencompra = {this.state.itemordencompra} 
                                    cabnc={this.state.cabnc} 
                                    detnc={this.state.detnc}
                                />
                            </VisorPDF>
                    </ModalPDF>
                </div>
                
            )
        }
    }
}

export default NotasCDList