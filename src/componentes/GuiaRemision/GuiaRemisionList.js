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
import ReactExport from "react-data-export";
import { BotonPDF, BotonExcel, BotonAdd, BotonPDFList } from "../Plantillas/Botones";
const ExcelFile = ReactExport.ExcelFile;
const ExcelSheet = ReactExport.ExcelFile.ExcelSheet;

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
        this.handleSavePDF = this.handleSavePDF.bind(this)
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
        doc.text("RELACION DE GUIAS DE REMISION HECHAS", 95, 10);
        console.log(this.state.data.GuiasRemision)
        doc.autoTable({
          body: this.state.data.GuiasRemision ,
          columns:[
            {header: 'Guia', dataKey: 'SerieNumeroComprobante'},
            {header: 'Motivo De Traslado', dataKey: 'MotivoDeTraslado'},
            {header: 'Fecha de Inicio de Traslado', dataKey: 'FechaInicioTraslado'},
            {header: 'Ubigeo Salida', dataKey: 'UbigeoSalida'},
            {header: 'Ubigeo Llegada', dataKey: 'UbigeoLlegada'},
            {header: 'Direccion Llegada', dataKey: 'DireccionLlegada'},
            {header: 'Peso(Kg)', dataKey: 'Peso'}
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

      getDataExportExcel(dataSet) {
        return [
          {
            columns: [
              {
                title: `RELACION DE GUIAS DE REMISIÓN `,
                width: { wpx: 80 }
              }
            ],
            data:[]
          },
          {
            columns:[
              {
                title: `GUIA`,
                width: { wpx: 150 }
              },
              {
                title: `MOTIVO DE TRASLADO`,
                width: { wpx: 150 }
              },
              {
                title: `FECHA DE INICIO DE TRASLADO `,
                width: { wpx: 200 }
              },
              {
                title: `UBIGEO DE SALIDA`,
                width: { wpx: 150 }
              },
              {
                title: `UBIGEO DE LLEGADA `,
                width: { wpx: 80 }
              },
              {
                title: `DIRECCION DE LLEGADA  `,
                width: { wpx: 150 }
              },
              {
                title: `PESO(Kg)`,
                width: { wpx: 150 }
              }
            ],
            data: dataSet.map(row => {
              return [
                {
                  value: row.SerieNumeroComprobante,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                  value: row.MotivoDeTraslado,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                  value: row.FechaInicioTraslado,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                  value: row.UbigeoSalida,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                  value: row.UbigeoLlegada,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                  value: row.DireccionLlegada,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                  value: row.Peso,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                }
              ];
            })
          }
        ];
      }

      handleSavePDFitem = (IdGuiaRemision) => {
        console.log(IdGuiaRemision)
        //Traer Guia de Remision por Id

        //Traer Detalle de la guia de remision por Id
        
        //Capturar la data y construir el pdf
        
      }

    render(){
        const dataExport = this.getDataExportExcel(this.state.data.GuiasRemision)
        console.log(dataExport)
            return(
                <React.Fragment>
                  <div id="productosContainer">
                    <div className="container">
                        <div className="row mb-3" >
                                <div align="right" className="col-12">
                                    <BotonAdd 
                                        to= "/GuiaRemision"
                                        title="Nueva Guía de Remisión"
                                    />
                                    <BotonPDF 
                                        title="Guardar PDF"
                                        onClick={this.handleSavePDF}
                                    />
                                    <ExcelFile
                                        element={
                                        <BotonExcel type="button" title="Guardar Excel"/>
                                        }
                                        filename={`relación_Guias`}
                                    >
                                    <ExcelSheet
                                        dataSet={dataExport}
                                        name="GuiasFile"
                                    >
                                    </ExcelSheet>
                                    </ExcelFile>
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
                                        ,{
                                            Header: "Editar",
                                            accessor: "Editar",
                                            width:'10%',
                                            filterable: false,
                                            Cell: (f) => {
                                                return (
                                                    <BotonPDFList
                                                        // to={"/almacenes/edit/" + f.original.IdAlmacen}
                                                        title="Guardar PDF"
                                                        onClick={() => this.handleSavePDFitem(f.original.IdGuiaRemision)}
                                                    />
                                                );
                                            },
                                        },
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

export default Empresas;