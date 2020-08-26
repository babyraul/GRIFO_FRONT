import React from "react";
import PageLoading from "../PageLoading.js";
import SelectSearch from "react-select-search";
import "../../pages/styles/SelectSearch.css";
import "react-moment";
import moment from "moment";
import '../styles/VentasPorProducto.css';
import ReactExport from "react-data-export";
import jsPDF from 'jspdf'
import 'jspdf-autotable'

const ExcelFile = ReactExport.ExcelFile;
const ExcelSheet = ReactExport.ExcelFile.ExcelSheet;

class VentasPorProducto extends React.Component{
    constructor(){
        super()
        this.state={
            dataProductos:[],
            isLoading: false,
            error: null,
            IdProducto: null,
            FechaInicio:"",
            FechaFin:"",
            dataVentas:{
                items:[]
            }
        }
        this.FechaChange = this.FechaChange.bind(this)
        this.handleProductoChange = this.handleProductoChange.bind(this)
    }

    componentDidMount(){
        this.getProductos();
        this.setState({ isLoading: true });
    }

    async getProductos() {
        await fetch("/api/productos")
          .then(response => response.json())
          .then(data => this.setState({ dataProductos: data.productos, isLoading: false }))
          .catch(error => this.setState({ error, isLoading: false }));
        //console.log(this.state.data)
    }

    ListaProductos(productos){
        //console.log(productos)
        return productos.map(producto => {
            //console.log(producto)
            return { name: producto.nombre, value: producto.id };
        });
    }

    handleProductoChange(e){
        //console.log(e.value)
        // console.log(e.name)

        this.setState({ 
            IdProducto: e.value
        });

    }

    FechaChange(e) {
        const { name,value } = e.target;
        //console.log(name,value)
        this.setState({
            [name]: value
        });
    }

    render(){
        const data = this.state.dataVentas.items
        console.log(data)
        //const dataExport = this.getDataExportExcel(data)
        if (this.state.dataProductos.length == 0) {
            return(
                <React.Fragment>
                    <div>
                        <PageLoading />
                    </div>
                </React.Fragment>
            )
        } else {
            return(
                <React.Fragment>
                    <div className="kardex__container">
                        <div className="kardex">
                            <SelectSearch
                                name="IdProducto"
                                value={this.state.IdProducto}
                                onChange={this.handleProductoChange}
                                //SI NO ESTA EN EL CONSTRUCTOR BIND(THIS) SE PONE (E)=>THIS.HANDLE(E)
                                options={this.ListaProductos(this.state.dataProductos)}
                                className="select-search-box"
                                placeholder="Seleccionar Producto"
                                required
                            />
                            
                            <div className="form-group reporteVentasProd">
                                <div>
                                    <b className="ml-4">*Fecha Inicio</b>
                                    <div className="KardexDocumento mb-4" >
                                        <div className="input__KardexDivSmall">
                                            <input
                                                className="FechaInicio input__linea"
                                                name="FechaInicio"
                                                onChange={this.FechaChange}
                                                type="date"
                                                value={this.state.FechaInicio}
                                                required
                                            />
                                        </div>
                                    </div> 
                                </div>
                                
                                <div>
                                    <b className="ml-4">*Fecha Fin</b>
                                    <div className="KardexDocumento mb-4">
                                        <div className="input__KardexDivSmall">
                                            <input
                                                className="FechaFin input__linea"
                                                name="FechaFin"
                                                onChange={this.FechaChange}
                                                type="date"
                                                value={this.state.FechaFin}
                                                required
                                            />
                                        </div>
                                    </div> 
                                </div>
                            </div>
                            
                            
                        </div>
                    </div>
                </React.Fragment>
            )
        }
    }
}

export default VentasPorProducto;