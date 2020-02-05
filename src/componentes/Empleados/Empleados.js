import React from 'react';
import '../styles/Empleados.css';
import {Link} from 'react-router-dom'
import PageLoading from "../PageLoading.js";
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";
import EmpleadosList from './EmpleadosList'
import jsPDF from "jspdf";
import ReactExport from "react-data-export";

const ExcelFile = ReactExport.ExcelFile;
const ExcelSheet = ReactExport.ExcelFile.ExcelSheet;

class Empleados extends React.Component{

    constructor(){
        super()
        this.state={ 
            buscarEstado:'activo',         
            buscar:"",
            data:{
                empleados:[]
            },
            loading:true,
            error:null
        }
        this.getEmpleados=this.getEmpleados.bind(this)
        this.handleChange=this.handleChange.bind(this)
        this.EstadoChange=this.EstadoChange.bind(this)
    }

    componentDidMount(){
        this.getEmpleados();
        this.intervalo=setInterval(this.getEmpleados,3000)
    }

    componentWillUnmount(){
        clearInterval(this.intervalo)
    }

    getEmpleados = async () =>{
        this.setState({loading:true, error:null})
        try {
            const response = await fetch('/api/empleados');
            const data = await response.json();
            this.setState({
                loading: false,
                data: data
            })
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    handleChange(e){        
        this.setState({
            buscar: e.target.value
        });
    }

    EstadoChange(e){
        
        this.setState({
            buscarEstado: e.target.value      
        });
    }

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
        doc.text(`RELACION DE EMPLEADOS ${this.state.buscarEstado.toUpperCase()}S`, 100, 10);
        doc.autoTable({
          body: this.state.data.empleados.filter((empleados) => {
            return empleados.Nombres.concat(empleados.Apellidos).toLowerCase()
                .includes(this.state.buscar.toLowerCase()) && empleados.Estado===this.state.buscarEstado
          }),
          columns:[
            {header: 'DNI', dataKey: 'DNI'},
            {header: 'NOMBRES', dataKey: 'Nombres'},
            {header: 'APELLIDOS', dataKey: 'Apellidos'},
            {header: 'TELÉFONO', dataKey: 'Telefono'},
            {header: 'CELULAR', dataKey: 'Celular'},
            {header: 'DIRECCIÓN', dataKey: 'Direccion'},
            {header: 'CORREO ELECTRÓNICO', dataKey: 'Correo'},
            {header: 'FECHA DE INGRESO', dataKey: `FechaIngreso`}
          ],
          styles: {
            fontSize: 11,
        },
        }).setFontSize(11);
        doc.setFontSize(10);
        doc.setFontType("italic");
        doc.text("Contatrib ERP", pageWidth - 7, pageHeight - 7, "right");
    
        doc.save("relación_Empleados.pdf");
    }

    getDataExportExcel(dataSet) {
        return [
          {
            columns: [
              {
                title: `RELACION DE EMPLEADOS ${this.state.buscarEstado.toUpperCase()}S`,
                width: { wpx: 80 }
              }
            ],
            data:[]
          },
          {
            columns:[
              {
                title: `DNI`,
                width: { wpx: 150 }
              },
              {
                title: `NOMBRES`,
                width: { wpx: 150 }
              },
              {
                title: `APELLIDOS `,
                width: { wpx: 150 }
              },
              {
                title: `TELÉFONO `,
                width: { wpx: 80 }
              },
              {
                title: `CELULAR  `,
                width: { wpx: 150 }
              },
              {
                title: `DIRECCIÓN`,
                width: { wpx: 150 }
              },
              {
                title: `CORREO ELECTRÓNICO`,
                width: { wpx: 150 }
              },
              {
                title: `FECHA DE INGRESO`,
                width: { wpx: 150 }
              }
            ],
            data: dataSet.map(row => {
              return [
                {
                  value: row.DNI,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                  value: row.Nombres,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                  value: row.Apellidos,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                  value: row.Telefono,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                  value: row.Celular,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                  value: row.Direccion,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                  value: row.Correo,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                    value: row.FechaIngreso,
                    style: {
                      fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                    }
                }
              ];
            })
          }
        ];
    }

    render(){

        const empleados = this.state.data.empleados.filter((empleados) => {
            return empleados.Nombres.concat(empleados.Apellidos).toLowerCase()
                .includes(this.state.buscar.toLowerCase()) && empleados.Estado===this.state.buscarEstado
        })
        const dataExport = this.getDataExportExcel(empleados)
        
        if (this.state.loading === true && this.state.data === undefined) {
            return (
              <React.Fragment>
                <Header
                  parent_icon={parent_icon_header}
                  child_icon={child_icon_header}
                  parent="Empleados"
                  child="Lista"
                />
                <div className="d-flex justify-content-center">
                  <label>Cargando...</label>
                  <div className="spinner-border text-primary ml-3" role="status">
                    <span className="sr-only">Loading...</span>
                  </div>
                </div>
              </React.Fragment>
            );
        }
      
        //mientras carga
        if (this.state.data.empleados.length===0) {
            return(
                <React.Fragment>
                    <Header
                        parent_icon={parent_icon_header}
                        child_icon={child_icon_header}
                        parent="Empleados"
                        child="Lista"
                    />
                    <div className="p-5">
                        <form>
                            <div className="row form-group col-12">
                                <label className=" mr-3">Estado</label>
                                <select className="buscarEstado mr-3" onChange={this.EstadoChange}>
                                <option value="activo">Activos</option>
                                <option value="inactivo">Inactivos</option>
                                <option value="suspendido">Suspendidos</option>
                            </select>
                                <div align ="right" className="mr-4 mb-2">
                                    <Link to="/empleados/add/" className=" btn btn-outline-primary" title="Nuevo Empleado">
                                        Nuevo<i className="ml-1 fa fa-user-plus" title="Nuevo Empleado"></i>
                                    </Link>
                                    <button title="Guardar PDF" className="btn btn-outline-danger ml-1 mr-1" onClick={(e)=>this.handleSavePDF(e)}> <i className="fas fa-file-pdf" ></i></button>
                                    <ExcelFile
                                        element={
                                            <button className="btn btn-outline-success" type="button">
                                            <i className="fas fa-file-excel"></i>
                                            </button>
                                        }
                                        filename={`relación_Empleados`}
                                        >
                                        <ExcelSheet
                                            dataSet={dataExport}
                                            name="EmpleadosFile"
                                        >
                                        </ExcelSheet>
                                    </ExcelFile>
                                </div>
                            </div>
                            
                        </form>
                        <div>
                            <PageLoading />
                        </div>
                    </div>
                </React.Fragment>
            )
        }else{
            const filtrarEmpleados = this.state.data.empleados.filter((empleados) => {
                return empleados.Nombres.concat(empleados.Apellidos).toLowerCase().includes(this.state.buscar.toLowerCase()) && empleados.Estado===this.state.buscarEstado
            })
            
            if(this.state.data.error){
                return `Error: ${this.state.error.message}`;
            }

            //no hay coincidencias con la busqueda
            if (filtrarEmpleados.length === 0) {
                return(
                    <React.Fragment>
                        <Header
                            parent_icon={parent_icon_header}
                            child_icon={child_icon_header}
                            parent="Empleados"
                            child="Lista"
                        />
                        <div className="p-5">
                            <form>
                                <div className="row form-group col-12">
                                    <label className=" mr-3">Estado</label>
                                    <select className="buscarEstado mr-3" onChange={this.EstadoChange}>
                                        <option value="activo">Activos</option>
                                        <option value="inactivo">Inactivos</option>
                                        <option value="suspendido">Suspendidos</option>
                                    </select>
                                    <div align ="right" className="mr-4 mb-2">
                                        <Link to="/empleados/add/" className=" btn btn-outline-primary" title="Nuevo Empleado">
                                            Nuevo<i className="ml-1 fa fa-user-plus" title="Nuevo Empleado"></i>
                                        </Link>
                                        <button title="Guardar PDF" className="btn btn-outline-danger ml-1 mr-1" onClick={(e)=>this.handleSavePDF(e)}> <i className="fas fa-file-pdf" ></i></button>
                                        <ExcelFile
                                            element={
                                                <button className="btn btn-outline-success" type="button">
                                                <i className="fas fa-file-excel"></i>
                                                </button>
                                            }
                                            filename={`relación_Empleados`}
                                            >
                                            <ExcelSheet
                                                dataSet={dataExport}
                                                name="EmpleadosFile"
                                            >
                                            </ExcelSheet>
                                        </ExcelFile>
                                    </div>
                                </div>
                                
                            </form>
                            <div className="mt-3">
                                <h3>No hay Resultados</h3>
                            </div>
                        </div>
                    </React.Fragment>
                )
            }
            return(
            <React.Fragment>
                <Header
                    parent_icon={parent_icon_header}
                    child_icon={child_icon_header}
                    parent="Empleados"
                    child="Lista"
                />
                <div className="p-5">
                    <form>
                        <div className="row form-group col-12">
                            <label className=" mr-3">Estado</label>
                            <select className="buscarEstado mr-3" onChange={this.EstadoChange}>
                                <option value="activo">Activos</option>
                                <option value="inactivo">Inactivos</option>
                                <option value="suspendido">Suspendidos</option>
                            </select>
                            <div align ="right" className="mr-4 mb-2">
                                <Link to="/empleados/add/" className=" btn btn-outline-primary" title="Nuevo Empleado">
                                    Nuevo<i className="ml-1 fa fa-user-plus" title="Nuevo Empleado"></i>
                                </Link>
                                <button title="Guardar PDF" className="btn btn-outline-danger ml-1 mr-1" onClick={(e)=>this.handleSavePDF(e)}> <i className="fas fa-file-pdf" ></i></button>
                                <ExcelFile
                                    element={
                                        <button className="btn btn-outline-success" type="button">
                                        <i className="fas fa-file-excel"></i>
                                        </button>
                                    }
                                    filename={`relación_Empleados`}
                                    >
                                    <ExcelSheet
                                        dataSet={dataExport}
                                        name="EmpleadosFile"
                                    >
                                    </ExcelSheet>
                                </ExcelFile>
                            </div>
                        </div>         
                    </form>

                    <div className="row">
                        {/* ******************************
                        *****TABLA LISTA DE EMPLEADOS*****
                        **********************************/}
                        <EmpleadosList
                            filtrarEmpleados={filtrarEmpleados}
                            link="/empleados/edit/"
                        />
                    </div>
                </div>
            </React.Fragment>
            )
        }
    }
}

export default Empleados;