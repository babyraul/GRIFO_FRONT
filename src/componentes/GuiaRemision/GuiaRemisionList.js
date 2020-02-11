import React from 'react';
import '../styles/tabla.css';
import LinkButton from "../../componentes/LinkButton";
//componentes

import {Link} from 'react-router-dom';
import PageLoading from '../PageLoading.js';
//Pdf
import jsPDF from "jspdf";
//React-Table
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from 'match-sorter';

class Empresas extends React.Component{

    constructor(){
        super()
        this.state={
            data: {
                GuiasRemision:[]
            },
            loading: true,
            error:null,
            statusModal: false,
        }
        this.obtenerGuiasRemision=this.obtenerGuiasRemision.bind(this)
    }

    componentDidMount(){
        this.obtenerGuiasRemision()
        // this.intervalo = setInterval(this.obtenerGuiasRemision,5000);
    } 
    componentWillUnmount(){
        clearInterval(this.intervalo);
    }

    obtenerGuiasRemision = async () =>{
        this.setState({loading:true, error:null})
        try {
            const response = await fetch('/api/guiaRemision/List');
            const data = await response.json();
            this.setState({
                loading: false,
                data: data
            })
            console.log(data)
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    //Cambiar acá si es necesario mostrar más datos en el pdf
    handleSavePDF(e) {
        e.preventDefault();
        let doc = new jsPDF({
          orientation: "landscape"
        });
        
        var pageHeight =
          doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
        var pageWidth =
          doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
        doc.setFontSize(14);
        doc.text("RELACION DE EMPRESAS ACTIVAS", 100, 10);
        doc.autoTable({
          body: this.state.data.empresas,
          columns:[
            {header: 'RUC', dataKey: 'Ruc'},
            {header: 'RAZÓN SOCIAL', dataKey: 'RazonSocial'},
            {header: 'NOMBRE COMERCIAL', dataKey: 'NombreComercial'},
            {header: 'UBIGEO', dataKey: 'Ubigeo'},
            {header: 'DIRECCIÓN', dataKey: 'Direccion'},
            {header: 'TELEFONO', dataKey: 'Telefono'},
            {header: 'CORREO ELECTRÓNICO', dataKey: 'CorreoElectronico'},
            {header: 'PÁGINA WEB', dataKey: 'PaginaWeb'},
            {header: 'ESTADO', dataKey: 'Estado'}
          ],
          styles: {
            fontSize: 11,
        },
        }).setFontSize(11);
        doc.setFontSize(10);
        doc.setFontType("italic");
        doc.text("Contatrib ERP", pageWidth - 7, pageHeight - 7, "right");
    
        doc.save("relación_Empresas.pdf");
      }

    render(){

        if(this.state.loading === true && this.state.data=== undefined){
            return <PageLoading/>;
        }


        if(this.state.data.GuiasRemision.length === 0){
            return (
                <div>
                    <h4>No se encontraron registros...</h4>
                    <Link className="btn btn-primary" to= "/empresas/add">Crear nueva Guia Remisión</Link>
                </div>
            );
        }else{
            
            if(this.state.data.error){
                return `Error: ${this.state.error.message}`;
            }

            return(
                <React.Fragment>
                <div className="container" >
                    <div  className="row justify-content-md-center">
                        <div className="col s8" >
                            <form>
                                {/* <input id="buscar" type="text" placeholder="Buscar" value={this.state.buscar}
                                        onChange={this.handleChange}/> */}
                                        <div align ="right" className="mr-4 mb-2">
                                <LinkButton title="Nueva Guía de Remisión" className="btn btn-outline-primary ml-1 mr-1" to= "/GuiaRemision"><i className="ml-1 fa fa-plus-square" ></i></LinkButton>
                                {/* <LinkButton title="Gestión de Precios" className="btn btn-outline-warning ml-1 mr-1" to= "/empresas/precios"><i className="ml-1 fa fa-coins" ></i></LinkButton>
                                <LinkButton title="Gestión de Vehículos" className="btn btn-outline-dark ml-1 mr-1" to= "/empresas/vehiculos"><i className="fas fa-car"></i></LinkButton>
                                <LinkButton title="Gestión de Transportistas" className="btn btn-outline-success ml-1 mr-1" to= "/empresas/transportistas"><i class="fas fa-biking"></i></LinkButton> */}
                                <button title="Guardar PDF" className="btn btn-outline-danger ml-1 mr-1" onClick={this.handleSavePDF}> <i className="fas fa-file-pdf" ></i></button>
                                </div>
                                {/* <label className="m-3"> Retenedor: </label>
                                <select onChange={this.RetenedorChange} className="btn btn-outline-dark dropdown-toggle m-3" aria-haspopup="true" aria-expanded="false">
                                    <option value="" defaultValue>Seleccionar</option>
                                    <option value="Activo">Activo</option>
                                    <option value="Inactivo">Inactivo</option>
                                </select>

                                <label className="m-3"> Percepcion: </label>
                                <select onChange={this.PercepcionChange} className="btn btn-outline-dark dropdown-toggle m-3" aria-haspopup="true" aria-expanded="false">
                                    <option value="" defaultValue>Seleccionar</option>
                                    <option value="Activo">Activo</option>
                                    <option value="Inactivo">Inactivo</option>
                                </select> */}
                                
                            </form>
                            <br></br>
                            <ReactTable
                            width='100%'  
                            data={this.state.data.GuiasRemision}
                            filterable
                            defaultFilterMethod={(filter, row) =>
                                String(row[filter.id]) === filter.value}
                                columns={[
                                    {
                                    columns: [
                                            {
                                            Header: "Guía",
                                            id:"SerieNumeroComprobante",
                                            accessor: "SerieNumeroComprobante",
                                            width:'8%',
                                            accessor: d => d.SerieNumeroComprobante,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["SerieNumeroComprobante"] }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Motivo",
                                            id:"MotivoDeTraslado",
                                            accessor: "MotivoDeTraslado",
                                            width:'25%',
                                            accessor: d => d.MotivoDeTraslado,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["MotivoDeTraslado"] }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Inicio de traslado",
                                            id:"FechaInicioTraslado",
                                            accessor: "FechaInicioTraslado",
                                            width:'10%',
                                            accessor: d => d.FechaInicioTraslado,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["FechaInicioTraslado"] }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Vehiculo",
                                            id:"Vehiculo",
                                            accessor: "Vehiculo",
                                            width:'8%',
                                            accessor: d => d.Vehiculo,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["Vehiculo"] }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Transportista",
                                            id:"Transportista",
                                            accessor: "Transportista",
                                            width:'8%',
                                            accessor: d => d.Transportista,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["Transportista"] }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "CoTransportista",
                                            id:"CoTransportista",
                                            accessor: "CoTransportista",
                                            width:'8%',
                                            accessor: d => d.CoTransportista,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["CoTransportista"] }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Direccion de Llegada",
                                            id:"DireccionLlegada",
                                            accessor: "DireccionLlegada",
                                            width:'8%',
                                            accessor: d => d.DireccionLlegada,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["DireccionLlegada"] }),
                                            filterAll: true
                                        }
                                        // ,{
                                        //     Header: "Editar",
                                        //     accessor: "Editar",
                                        //     width:'10%',
                                        //     filterable: false,
                                        //     Cell: (f) => {
                                        //         return (
                                        //             <div align="center">
                                                        
                                        //             </div>
                                        //         );
                                        //     },
                                        // },
                                        ]
                                    },
                                ]}
                                 defaultPageSize={5}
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
                </React.Fragment>
            )
        }
    }

}

export default Empresas;