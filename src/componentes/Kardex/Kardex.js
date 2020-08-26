import React from "react";
import PageLoading from "../PageLoading.js";
import SelectSearch from "react-select-search";
import "../../pages/styles/SelectSearch.css";
import "react-moment";
import moment from "moment";
import { BOLETA } from "../../Global.js";
import ReactExport from "react-data-export";
import { BotonExcel, BotonLetras, BotonPDF } from "../Plantillas/Botones.js";
import { notificationKardexProductoNull, notificationKardexFechas } from "./KardexNotify.js";
import '../styles/Kardex.css';
import jsPDF from 'jspdf'
import 'jspdf-autotable'

const ExcelFile = ReactExport.ExcelFile;
const ExcelSheet = ReactExport.ExcelFile.ExcelSheet;

class Kardex extends React.Component{
    constructor(){
        super()
        this.state={
            dataProductos:[],
            isLoading: false,
            error: null,
            IdProducto: null,
            nombreProducto:"",
            FechaInicio:"",
            FechaFin:"",
            dataVentas:{
                items:[]
            },
            RUC:"",
            RazonSocial:"",
            Establecimiento:"",
            stockInicial:0,
            costoInicial:0,
            CodigoExistencia:"",
            CodigoUnidad:"",
            Descripcion:"",
            CodigoProducto:"",
            TotalCantidadEntradas:0,
            TotalCostoUnitarioEntradas:0,
            TotalCostoTotalEntradas:0,
            TotalCantidadSalidas:0,
            TotalCostoUnitarioSalidas:0,
            TotalCostoTotalSalidas:0,
            TotalCantidadSaldo:0,
            TotalCostoUnitarioSaldo:0,
            TotalCostoTotalSaldo:0,
            displayButton:"none"
        }
        this.handleChange = this.handleChange.bind(this)
        this.FechaChange = this.FechaChange.bind(this)
        this.handleProductoChange = this.handleProductoChange.bind(this)
    }

    componentDidMount(){
        this.getProductos();
        this.setState({ isLoading: true });
        this.getDataEmpresa()
    }

    async getProductos() {
        await fetch("/api/productos")
          .then(response => response.json())
          .then(data => this.setState({ dataProductos: data.productos, isLoading: false }))
          .catch(error => this.setState({ error, isLoading: false }));
        //console.log(this.state.data)
    }

    async getProductosById(IdProducto){
        this.setState({ loading: true, error: null });
        try {
          await fetch(`/api/kardex/InfoProducto/${IdProducto}`)
          .then(res => res.json())
          .then(data => {
            //console.log(data)
            this.setState({
                loading:false,
                CodigoExistencia:data[0].CodigoExistencia,
                CodigoUnidad:data[0].CodigoUnidad,
                Descripcion:data[0].Descripcion,
                CodigoProducto:data[0].CodigoProducto
            })
          });
        } catch (error) {
          this.setState({
            loading: false,
            error: error,
          });
          console.log(error)
        }
        //console.log()
    }

    ListaProductos(productos){
        //console.log(productos)
        return productos.map(producto => {
            //console.log(producto)
            return { name: producto.nombre, value: producto.id };
        });
    }

    async getDataEmpresa() {
        //console.log(IdSucursal);
        this.setState({ loading: true, error: null });
        try {
          await fetch(`/api/kardex/InfoEmpresa`)
          .then(res => res.json())
          .then(data => {
            //console.log(data)
            this.setState({
                loading:false,
                RUC:data[0].Ruc,
                RazonSocial:data[0].RazonSocial,
                Establecimiento:data[0].NombreUbigeo.concat(`- ${data[0].Direccion}`)
            })
          });
        } catch (error) {
          this.setState({
            loading: false,
            error: error,
          });
          console.log(error)
        }
    }

    handleProductoChange(e){
        //console.log(e.value)
        // console.log(e.name)

        this.setState({ 
            IdProducto: e.value,
            nombreProducto: e.name
        });
        this.getProductosById(e.value)
    }
    
    handleChange(e) {
        const { name,value } = e.target;
        //console.log(name,value)
        if (value == "") {
            this.setState({
                [name]: 0
            });
        } else {
            this.setState({
                [name]: parseFloat(value)
            });
        }
        
    }

    FechaChange(e) {
        const { name,value } = e.target;
        //console.log(name,value)
        this.setState({
            [name]: value
        });
    }

    async GetKardex(){
        //console.log(this.state.dataEmpresa[0].Ruc)
        this.setState({ isLoading: true, error: null });
        if(this.state.IdProducto == null){
            notificationKardexProductoNull()
        }else{
            if (this.state.FechaInicio > this.state.FechaFin) {
                notificationKardexFechas()
            } else {
                try {
                    // debugger
                    const response = await fetch(
                        `/api/kardex/getProductoKardex/IdProducto=${this.state.IdProducto}&FechaInicio=${this.state.FechaInicio}&FechaFin=${this.state.FechaFin}`
                    )
                    // .then(res => res.json())
                    // .then(data => console.log(data))
                    // .catch(err => console.log(err));
                    const items = await response.json();
                    // console.log(items)
                    this.setState({
                        isLoading: false,
                        dataVentas:items
                    })
                    await this.MostrarListaSalidas()
                        .then(()=>this.calculoTotales())
                    this.setState({displayButton:"inline"})

                } catch (error) {
                    this.setState({
                        isLoading: false,
                        error: error,
                    });
                    console.log(error)
                }
            }
        }
        
    }

    async handleSavePDF(){
        const doc = new jsPDF({
            orientation: 'landscape'
        })
        doc.setFontSize(10);
        doc.text('FORMATO 13.1: "REGISTRO DE INVENTARIO PERMANENTE VALORIZADO - DETALLE DEL INVENTARIO VALORIZADO"', 10, 10)
        doc.text(`PERIODO: ${moment(this.state.FechaInicio).format("DD/MM/YYYY")} - ${moment(this.state.FechaFin).format("DD/MM/YYYY")}`,10,20)
        doc.text(`RUC: ${this.state.RUC}`, 10, 25)
        doc.text(`APELLIDOS Y NOMBRES, DENOMINACIÓN O RAZÓN SOCIAL: ${this.state.RazonSocial}`, 10, 30)
        doc.text(`ESTABLECIMIENTO: ${this.state.Establecimiento}`, 10, 35)
        doc.text(`CÓDIGO DE LA EXISTENCIA:  ${this.state.CodigoProducto}`, 10, 40)
        doc.text(`TIPO: (TABLA 5): ${this.state.CodigoExistencia} ${this.state.Descripcion}`, 10, 45)
        doc.text(`DESCRIPCIÓN: ${this.state.nombreProducto}`, 10, 50)
        doc.text(`CÓDIGO DE LA UNIDAD DE MEDIDA: ${this.state.CodigoUnidad}`, 10, 55)
        doc.text(`MÉTODO DE EVALUACIÓN: `, 10, 60)
        //doc.setFontSize(5);
        doc.autoTable({ 
            html: '#tableKardex', 
            startY: 70,
            styles: {
                overflow: "linebreak",
                lineWidth: 0.1,
                tableWidth: "auto",
                columnWidth: "auto",
                halign: "center",
                fontSize:8
            },
            theme: "plain"
        })
        doc.text(`(1) Dirección del Establecimiento o Código según el Registro Único de Contribuyentes.`, 10, doc.autoTable.previous.finalY+10)
        doc.save(`${moment(this.state.FechaInicio).format("DD/MM/YYYY")} - ${moment(this.state.FechaFin).format("DD/MM/YYYY")}.pdf`)
    }

    MostrarListaSalidas = async() => {
        /*this.state.lista.items=[]
        let lista = items
        
        this.state.lista.items=(lista)*/
        //this.setState(this.state.lista)
        // debugger
        //console.log(this.state.FechaInicio)
        const inicial = {
            FechaEmision:this.state.FechaInicio,
            TipoDocumento:BOLETA,
            Serie:"b001",
            NumeroComprobante:"0000000",
            TipoOperacion:2,
            CantidadEntrada:this.state.stockInicial,
            CostoUnitarioEntrada:this.state.costoInicial,
            CostoTotalEntrada:0,
            CantidadSalida:0,
            CostoUnitarioSalida:0,
            CostoTotalSalida:0,
            CantidadSaldo:0,
            CostoUnitarioSaldo:0,
            CostoTotalSaldo:0
        }
        if (inicial.CantidadEntrada == 0 && inicial.CostoUnitarioEntrada == 0) {
            this.calculoCostos(this.state.dataVentas.items)
            this.setState(this.state.dataVentas)
        } else {
            this.state.dataVentas.items.splice(0,0,inicial)
            this.calculoCostos(this.state.dataVentas.items)
            this.setState(this.state.dataVentas)
        }
        //console.log(this.state.dataVentas.items)
    }

    calculoCostos(items){
        //console.log(items)
        let ultimoCosto = 0
        items[0].CostoTotalEntrada = items[0].CantidadEntrada * items[0].CostoUnitarioEntrada
        items[0].CantidadSaldo += items[0].CantidadEntrada
        items[0].CostoTotalSaldo = items[0].CostoTotalEntrada
        items[0].CostoUnitarioSaldo = items[0].CostoTotalSaldo / items[0].CantidadSaldo
        if ( isNaN(items[0].CostoUnitarioSaldo) ) {
            items[0].CostoUnitarioSaldo = 0
        }
        ultimoCosto = items[0].CostoUnitarioSaldo

        for (let i = 1; i < items.length; i++) {
            
            if (items[i].TipoOperacion === 1) {
                items[i].CostoUnitarioSalida = ultimoCosto
                items[i].CostoTotalSalida = items[i].CantidadSalida * items[i].CostoUnitarioSalida
                items[i].CantidadSaldo = items[i-1].CantidadSaldo - items[i].CantidadSalida
                items[i].CostoTotalSaldo = items[i-1].CostoTotalSaldo - items[i].CostoTotalSalida
                items[i].CostoUnitarioSaldo = items[i].CostoTotalSaldo / items[i].CantidadSaldo

                if ( isNaN(items[i].CostoUnitarioSaldo) ) {
                    items[i].CostoUnitarioSaldo = 0
                }
                if ( items[i].CostoTotalSaldo < 0 ) {
                    items[i].CostoTotalSaldo *= -1
                }
                if ( items[i].CostoUnitarioSaldo < 0 ) {
                    items[i].CostoUnitarioSaldo *= -1
                }
            }else{
                items[i].CostoTotalEntrada = items[i].CantidadEntrada * items[i].CostoUnitarioEntrada
                if (!items[i-1]) {
                    items[i].CantidadSaldo = items[i].CantidadEntrada
                    items[i].CostoUnitarioSaldo = items[i].CostoUnitarioEntrada
                    items[i].CostoTotalSaldo = items[i].CantidadSaldo * items[i].CostoUnitarioSaldo
                } else {
                    items[i].CantidadSaldo = items[i].CantidadEntrada + items[i-1].CantidadSaldo
                    items[i].CostoTotalSaldo = items[i].CostoTotalEntrada + items[i-1].CostoTotalSaldo
                    items[i].CostoUnitarioSaldo = items[i].CostoTotalSaldo / items[i].CantidadSaldo
                }
                if ( isNaN(items[0].CostoUnitarioSaldo) ) {
                    items[0].CostoUnitarioSaldo = 0
                }
                if ( items[i].CostoTotalSaldo < 0 ) {
                    items[i].CostoTotalSaldo *= -1
                }
                if ( items[i].CostoUnitarioSaldo < 0 ) {
                    items[i].CostoUnitarioSaldo *= -1
                }
                ultimoCosto = items[i].CostoUnitarioSaldo
            }
        }
    }

    calculoTotales = () => {

        const lista = this.state.dataVentas.items

        const TotalCantidadEntradas = (total,{CantidadEntrada}) => total + CantidadEntrada
        const TotalCostoUnitarioEntradas = (total,{CostoUnitarioEntrada}) => total + CostoUnitarioEntrada
        const TotalCostoTotalEntradas = (total,{CostoTotalEntrada}) => total + CostoTotalEntrada

        const TotalCantidadSalidas = (total,{CantidadSalida}) => total + CantidadSalida
        const TotalCostoUnitarioSalidas = (total,{CostoUnitarioSalida}) => total + CostoUnitarioSalida
        const TotalCostoTotalSalidas = (total,{CostoTotalSalida}) => total + CostoTotalSalida

        const TotalCantidadSaldo = (total,{CantidadSaldo}) => total + CantidadSaldo
        const TotalCostoUnitarioSaldo = (total,{CostoUnitarioSaldo}) => total + CostoUnitarioSaldo
        const TotalCostoTotalSaldo = (total,{CostoTotalSaldo}) => total + CostoTotalSaldo

        this.setState({
            TotalCantidadEntradas:lista.reduce(TotalCantidadEntradas,0),
            TotalCostoUnitarioEntradas:lista.reduce(TotalCostoUnitarioEntradas,0),
            TotalCostoTotalEntradas:lista.reduce(TotalCostoTotalEntradas,0),

            TotalCantidadSalidas:lista.reduce(TotalCantidadSalidas,0),
            TotalCostoUnitarioSalidas:lista.reduce(TotalCostoUnitarioSalidas,0),
            TotalCostoTotalSalidas:lista.reduce(TotalCostoTotalSalidas,0),

            TotalCantidadSaldo:lista.reduce(TotalCantidadSaldo,0),
            TotalCostoUnitarioSaldo:lista.reduce(TotalCostoUnitarioSaldo,0),
            TotalCostoTotalSaldo:lista.reduce(TotalCostoTotalSaldo,0)
        })
        // console.log(
        //     "TotalCantidadEntradas",lista.reduce(TotalCantidadEntradas,0),
        //     "TotalCostoUnitarioEntradas",lista.reduce(TotalCostoUnitarioEntradas,0),
        //     "TotalCostoTotalEntradas",lista.reduce(TotalCostoTotalEntradas,0),

        //     "TotalCantidadSalidas",lista.reduce(TotalCantidadSalidas,0),
        //     "TotalCostoUnitarioSalidas",lista.reduce(TotalCostoUnitarioSalidas,0),
        //     "TotalCostoTotalSalidas",lista.reduce(TotalCostoTotalSalidas,0),

        //     "TotalCantidadSaldo",lista.reduce(TotalCantidadSaldo,0),
        //     "TotalCostoUnitarioSaldo",lista.reduce(TotalCostoUnitarioSaldo,0),
        //     "TotalCostoTotalSaldo",lista.reduce(TotalCostoTotalSaldo,0),
        // )
    }

    getDataExportExcel(data){
        return[
            {
                columns: [
                    {
                        title: `FORMATO 13.1: "REGISTRO DE INVENTARIO PERMANENTE VALORIZADO - DETALLE DEL INVENTARIO VALORIZADO"`
                    }/*,
                    {
                        title:"",
                        width: { wpx: 150 }
                    }*/
                ],
                data: [
                    [],
                    [
                        {
                        value:"PERIODO:",
                        style:{font:{bold:true}}
                        }, 
                        `${moment(this.state.FechaInicio).format("DD/MM/YYYY")} - 
                        ${moment(this.state.FechaFin).format("DD/MM/YYYY")}`
                    ],
                    [ 
                        { 
                            value:"RUC:", 
                            style:{
                                font:{bold:true}} 
                        }, 
                        `${this.state.RUC}` 
                    ],
                    [ 
                        { 
                            value:"APELLIDOS Y NOMBRES, DENOMINACIÓN O RAZÓN SOCIAL:", 
                            style:{
                                font:{bold:true}
                            } 
                        },
                        null,null,null,
                        {
                            value: `${this.state.RazonSocial}`,
                            style: {
                                fill: { patternType: "solid", fgColor: { rgb: "FFFFFF" }}
                            }
                        //font:{color:{ rgb: "2E2EFE" }} color de  letra
                        }
                    ],
                    [
                        { 
                            value:"ESTABLECIMIENTO:", 
                            style:{
                                font:{bold:true}
                            } 
                        },
                        null,null,
                        { 
                            value:`${this.state.Establecimiento}` 
                        }
                    ],
                    [   
                        { 
                            value:"CÓDIGO DE LA EXISTENCIA:", 
                            style:{
                                font:{bold:true}
                            } 
                        },
                        null,null,
                        { 
                            value:`${this.state.CodigoProducto}` 
                        }
                    ],
                    [
                        { 
                            value:"TIPO (TABLA 5):", 
                            style:{font:{bold:true}} 
                        },null,null,
                        { 
                            value:`${this.state.CodigoExistencia} ${this.state.Descripcion}` 
                        }
                    ],
                    [
                        { 
                            value:"DESCRIPCIÓN:", 
                            style:{
                                font:{bold:true}
                            } 
                        },
                        null,null,
                        { 
                            value:`${this.state.nombreProducto}` 
                        }
                    ],
                    [
                        { 
                            value:"CÓDIGO DE LA UNIDAD DE MEDIDA:", 
                            style:{
                                font:{bold:true}
                            } 
                        },
                        null,null,
                        { 
                            value:`${this.state.CodigoUnidad}` 
                        }
                    ],
                    [
                        { 
                            value:"MÉTODO DE EVALUACIÓN:", 
                            style:{
                                font:{bold:true}} 
                        }
                    ]
                ]
            },
            {//ySteps: -1,
                columns:
                [
                    {title:""},
                    {
                        title:"",
                        width: { wpx: 150 }
                    },
                    {title:""},
                    {
                        title:"",
                        width: { wpx: 100 }
                    },
                    {
                        title:"",
                        width: { wpx: 100 }
                    },
                    {
                        title:"",
                        width: { wpx: 120 }
                    },
                    {
                        title:"",
                        width: { wpx: 120 }
                    },
                    {
                        title:"",
                        width: { wpx: 120 }
                    },
                    {
                        title:"",
                        width: { wpx: 120 }
                    },
                    {
                        title:"",
                        width: { wpx: 120 }
                    },
                    {
                        title:"",
                        width: { wpx: 120 }
                    },
                    {
                        title:"",
                        width: { wpx: 120 }
                    },
                    {
                        title:"",
                        width: { wpx: 120 }
                    },
                    {
                        title:"",
                        width: { wpx: 120 }
                    }
                ],
                data:
                [
                    [
                        { 
                            value:"               DOCUMENTO DE TRASLADO, COMPROBANTE DE PAGO, ", 
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true} 
                            }
                        },null,null,null,
                        { 
                            value:"          TIPO DE ", 
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true},
                                border: {bottom:{style: "thin", color: { rgb: "FFFFFFFF" } }}
                            }
                        },
                        { 
                            value:"                                          ENTRADAS", 
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true} 
                            }
                        },null,
                        {
                            value:"",
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true},
                                border: {left:{style: "thin", color: { rgb: "FFFFFFFF" } }}
                            }
                        },
                        { 
                            value:"                                     SALIDAS", 
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true} 
                            }
                        },null,
                        {
                            value:"",
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true},
                                border: {left:{style: "thin", color: { rgb: "FFFFFFFF" } }}
                            }
                        },
                        { 
                            value:"                             SALDO FINAL", 
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true} 
                            }
                        },null,
                        {
                            value:"",
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true},
                                border: {left:{style: "thin", color: { rgb: "FFFFFFFF" } }}
                            }
                        }
                    ],
                    [
                        { 
                            value:"                                DOCUMENTO INTERNO O SIMILAR", 
                            style:{
                                fill:{patternType: "solid", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true} 
                            }
                        },null,null,null,
                        { 
                            value:"      OPERACIÓN", 
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true},
                                border: {bottom:{style: "thin", color: { rgb: "FFFFFFFF" } }}
                            }
                        },
                        { 
                            value:"       CANTIDAD", 
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true},
                                border: {bottom:{style: "thin", color: { rgb: "FFFFFFFF" } }} 
                            }
                        },
                        { 
                            value:"  COSTO UNITARIO", 
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true} ,
                                border: {bottom:{style: "thin", color: { rgb: "FFFFFFFF" } }}
                            }
                        },
                        { 
                            value:"   COSTO TOTAL", 
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true},
                                border: {bottom:{style: "thin", color: { rgb: "FFFFFFFF" } }}
                            }
                        },
                        { 
                            value:"       CANTIDAD", 
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true},
                                border: {bottom:{style: "thin", color: { rgb: "FFFFFFFF" } }}
                            }
                        },
                        { 
                            value:"  COSTO UNITARIO", 
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true},
                                border: {bottom:{style: "thin", color: { rgb: "FFFFFFFF" } }}
                            }
                        },
                        { 
                            value:"   COSTO TOTAL", 
                            style:{ 
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true},
                                border: {bottom:{style: "thin", color: { rgb: "FFFFFFFF" } }} 
                            }
                        },
                        { 
                            value:"       CANTIDAD", 
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true},
                                border: {bottom:{style: "thin", color: { rgb: "FFFFFFFF" } }} 
                            }
                        },
                        { 
                            value:"  COSTO UNITARIO", 
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true},
                                border: {bottom:{style: "thin", color: { rgb: "FFFFFFFF" } }} 
                            }
                        },
                        { 
                            value:"   COSTO TOTAL", 
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true},
                                border: {bottom:{style: "thin", color: { rgb: "FFFFFFFF" } }} 
                            }
                        }
                    ],
                    [
                        { 
                            value:"       FECHA", 
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true} 
                            }
                        },
                        { 
                            value:"      TIPO (TABLA 10)", 
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true} 
                            }
                        },
                        { 
                            value:"         SERIE", 
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true}
                            }
                        },
                        { 
                            value:"       NÚMERO", 
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true} 
                            }
                        },
                        { 
                            value:"       (TABLA 12)", 
                            style:{
                                fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                                font:{bold:true} 
                            }
                        }
                    ]
                ]
            },
            {
                // xSteps: 1, // Will start putting cell with 1 empty cell on left most
                // ySteps: 5, //will put space of 5 rows,
                ySteps: -1,
                columns:[],
                data: data.map(row => {
                    return [
                        {
                            value: moment(row.FechaEmision).format("DD/MM/YYYY"),
                            style: {
                            fill: { patternType: "none", fgColor: { rgb: "F6F8FA" } }
                            //font:{color:{ rgb: "2E2EFE" }} color de  letra
                            }
                        },
                        {
                            value: row.TipoDocumento,
                            style: {
                              fill: { patternType: "none", fgColor: { rgb: "F6F8FA" }},
                              alignment: {horizontal:"center"}
                            }
                        }/*,{}*/,
                        {
                            value: row.Serie,
                            style: {
                              fill: { patternType: "none", fgColor: { rgb: "F6F8FA" } }
                            }
                        },
                        {
                            value: row.NumeroComprobante,
                            style: {
                              fill: { patternType: "none", fgColor: { rgb: "F6F8FA" } }
                            }
                        },
                        {
                            value: row.TipoOperacion,
                            style: {
                              fill: { patternType: "none", fgColor: { rgb: "F6F8FA" } },
                            //   border: {top:{style: "thin", color: "#2E2EFE" }}
                              alignment: {horizontal:"center"}
                            
                            }
                        },
                        {
                            value: row.CantidadEntrada.toLocaleString("en", {
                                minimumFractionDigits: 6,
                                maximumFractionDigits: 6
                            }),
                            style: {
                              fill: { patternType: "none", fgColor: { rgb: "F6F8FA" } },
                              alignment:{horizontal:"right"}
                            }
                        },
                        {
                            value: row.CostoUnitarioEntrada.toLocaleString("en", {
                                minimumFractionDigits: 6,
                                maximumFractionDigits: 6
                            }),
                            style: {
                              fill: { patternType: "none", fgColor: { rgb: "F6F8FA" } },
                              alignment:{horizontal:"right"}
                            }
                        },
                        {
                            value: row.CostoTotalEntrada.toLocaleString("en", {
                                minimumFractionDigits: 6,
                                maximumFractionDigits: 6
                            }),
                            style: {
                              fill: { patternType: "none", fgColor: { rgb: "F6F8FA" } },
                              alignment:{horizontal:"right"}
                            }
                        },
                        {
                            value: row.CantidadSalida.toLocaleString("en", {
                                minimumFractionDigits: 6,
                                maximumFractionDigits: 6
                            }),
                            style: {
                              fill: { patternType: "none", fgColor: { rgb: "F6F8FA" } },
                              alignment:{horizontal:"right"}
                            }
                        },
                        {
                            value: row.CostoUnitarioSalida.toLocaleString("en", {
                                minimumFractionDigits: 6,
                                maximumFractionDigits: 6
                            }),
                            style: {
                              fill: { patternType: "none", fgColor: { rgb: "F6F8FA" } },
                              alignment:{horizontal:"right"}
                            }
                        },
                        {
                            value: row.CostoTotalSalida.toLocaleString("en", {
                                minimumFractionDigits: 6,
                                maximumFractionDigits: 6
                            }),
                            style: {
                              fill: { patternType: "none", fgColor: { rgb: "F6F8FA" } },
                              alignment:{horizontal:"right"}
                            }
                        },
                        {
                            value: row.CantidadSaldo.toLocaleString("en", {
                                minimumFractionDigits: 6,
                                maximumFractionDigits: 6
                            }),
                            style: {
                              fill: { patternType: "none", fgColor: { rgb: "F6F8FA" } },
                              alignment:{horizontal:"right"}
                            }
                        },
                        {
                            value: row.CostoUnitarioSaldo.toLocaleString("en", {
                                minimumFractionDigits: 6,
                                maximumFractionDigits: 6
                            }),
                            style: {
                              fill: { patternType: "none", fgColor: { rgb: "F6F8FA" } },
                              alignment:{horizontal:"right"}
                            }
                        },
                        {
                            value: row.CostoTotalSaldo.toLocaleString("en", {
                                minimumFractionDigits: 6,
                                maximumFractionDigits: 6
                            }),
                            style: {
                              fill: { patternType: "none", fgColor: { rgb: "F6F8FA" } },
                              alignment:{horizontal:"right"}
                            }
                        },
                    ]
                })
            },
            {
                xSteps:4,
                ySteps:-1,
                columns:[],
                data:[
                    [
                        { 
                            value:"        TOTALES", 
                            style:{fill:{patternType: "none", fgColor: { rgb: "FFFFFF" }},
                            font:{bold:true} }
                        },
                        {
                            value: this.state.TotalCantidadEntradas.toLocaleString("en", {
                                minimumFractionDigits: 6,
                                maximumFractionDigits: 6
                            }),
                            style: {
                              fill: { patternType: "none", fgColor: { rgb: "F6F8FA" } },
                              alignment:{horizontal:"right"}
                            }
                        },null
                        /*{
                            value: this.state.TotalCostoUnitarioEntradas.toLocaleString("en", {
                                minimumFractionDigits: 6,
                                maximumFractionDigits: 6
                            }),
                            style: {
                              fill: { patternType: "solid", fgColor: { rgb: "A4A4A4" } },
                              alignment:{horizontal:"right"}
                            }
                        }*/,
                        {
                            value: this.state.TotalCostoTotalEntradas.toLocaleString("en", {
                                minimumFractionDigits: 6,
                                maximumFractionDigits: 6
                            }),
                            style: {
                              fill: { patternType: "none", fgColor: { rgb: "F6F8FA" } },
                              alignment:{horizontal:"right"}
                            }
                        },
                        {
                            value: this.state.TotalCantidadSalidas.toLocaleString("en", {
                                minimumFractionDigits: 6,
                                maximumFractionDigits: 6
                            }),
                            style: {
                              fill: { patternType: "none", fgColor: { rgb: "F6F8FA" } },
                              alignment:{horizontal:"right"}
                            }
                        },null
                        /*{
                            value: this.state.TotalCostoUnitarioSalidas.toLocaleString("en", {
                                minimumFractionDigits: 6,
                                maximumFractionDigits: 6
                            }),
                            style: {
                              fill: { patternType: "solid", fgColor: { rgb: "A4A4A4" } },
                              alignment:{horizontal:"right"}
                            }
                        }*/,
                        {
                            value: this.state.TotalCostoTotalSalidas.toLocaleString("en", {
                                minimumFractionDigits: 6,
                                maximumFractionDigits: 6
                            }),
                            style: {
                              fill: { patternType: "none", fgColor: { rgb: "F6F8FA" } },
                              alignment:{horizontal:"right"}
                            }
                        },null
                        /*{
                            value: this.state.TotalCantidadSaldo.toLocaleString("en", {
                                minimumFractionDigits: 6,
                                maximumFractionDigits: 6
                            }),
                            style: {
                              fill: { patternType: "solid", fgColor: { rgb: "A4A4A4" } },
                              alignment:{horizontal:"right"}
                            }
                        }*/,null
                        /*{
                            value: this.state.TotalCostoUnitarioSaldo.toLocaleString("en", {
                                minimumFractionDigits: 6,
                                maximumFractionDigits: 6
                            }),
                            style: {
                              fill: { patternType: "solid", fgColor: { rgb: "A4A4A4" } },
                              alignment:{horizontal:"right"},
                              border: {
                                  left:{style: "thin", color: { rgb: "80000000" }} ,
                                  right:{style: "thin", color: { rgb: "80000000" }}
                              }
                            }
                        }*/,null
                        /*{
                            value: this.state.TotalCostoTotalSaldo.toLocaleString("en", {
                                minimumFractionDigits: 6,
                                maximumFractionDigits: 6
                            }),
                            style: {
                              fill: { patternType: "solid", fgColor: { rgb: "A4A4A4" } },
                              alignment:{horizontal:"right"}
                            }
                        }*/,
                    ]
                ]
            },
            {
                columns:[],
                data:[
                    [
                        { 
                            value:"(1) Dirección del Establecimiento o Código según el Registro Único de Contribuyentes.", 
                            style:{
                                font:{bold:true}
                            } 
                        }
                    ]
                ]
            }
        ]
    }

    tabla () {
        const kardex = this.state.dataVentas.items
        return(
            <React.Fragment>
                <table id="tableKardex" className="table" hidden>
                    <thead>
                        <tr>
                            <th colSpan="4" rowSpan="2">
                                DOCUMENTO DE TRASLADO, COMPROBANTE DE PAGO, 
                                DOCUMENTO INTERNO O SIMILAR
                            </th>

                            <th rowSpan="3">TIPO OPERACIÓN (TABLA 12)</th>

                            <th colSpan="3">
                                ENTRADAS
                            </th>
                            <th colSpan="3">
                                SALIDAS
                            </th>
                            <th colSpan="3">
                                SALDO
                            </th>
                        </tr>
                            
                        <tr>
                            <th rowSpan="2">
                                CANTIDAD
                            </th>
                            <th rowSpan="2">
                                COSTO UNITARIO
                            </th>
                            <th rowSpan="2">
                                COSTO TOTAL
                            </th>

                            <th rowSpan="2">
                                CANTIDAD
                            </th>
                            <th rowSpan="2">
                                COSTO UNITARIO
                            </th>
                            <th rowSpan="2">
                                COSTO TOTAL
                            </th>

                            <th rowSpan="2">
                                CANTIDAD
                            </th>
                            <th rowSpan="2">
                                COSTO UNITARIO
                            </th>
                            <th rowSpan="2">
                                COSTO TOTAL
                            </th>
                        </tr>

                        <tr>
                            <th>Fecha</th>
                            <th>Tipo Documento</th>
                            <th>Serie</th>
                            <th>Número</th>
                        </tr>
                    </thead>
                    
                    <tbody>
                        {kardex.map(item=>{
                            return(
                                <tr key={"123"}>
                                    <td>{moment(item.FechaEmision).format("DD/MM/YYYY")}</td>
                                    <td>{item.TipoDocumento}</td>
                                    <td>{item.Serie}</td>
                                    <td>{item.NumeroComprobante}</td>
                                    <td>{item.TipoOperacion}</td>
                                    <td>
                                        {item.CantidadEntrada.toLocaleString("en", {
                                            minimumFractionDigits: 6,
                                            maximumFractionDigits: 6
                                        })}
                                    </td>
                                    <td>
                                        {item.CostoUnitarioEntrada.toLocaleString("en", {
                                            minimumFractionDigits: 6,
                                            maximumFractionDigits: 6
                                        })}
                                    </td>
                                    <td>
                                        {item.CostoTotalEntrada.toLocaleString("en", {
                                            minimumFractionDigits: 6,
                                            maximumFractionDigits: 6
                                        })}
                                    </td>
                                    <td>
                                        {item.CantidadSalida.toLocaleString("en", {
                                            minimumFractionDigits: 6,
                                            maximumFractionDigits: 6
                                        })}
                                    </td>
                                    <td>
                                        {item.CostoUnitarioSalida.toLocaleString("en", {
                                            minimumFractionDigits: 6,
                                            maximumFractionDigits: 6
                                        })}
                                    </td>
                                    <td>
                                        {item.CostoTotalSalida.toLocaleString("en", {
                                            minimumFractionDigits: 6,
                                            maximumFractionDigits: 6
                                        })}
                                    </td>
                                    <td>
                                        {item.CantidadSaldo.toLocaleString("en", {
                                            minimumFractionDigits: 6,
                                            maximumFractionDigits: 6
                                        })}
                                    </td>
                                    <td>
                                        {item.CostoUnitarioSaldo.toLocaleString("en", {
                                            minimumFractionDigits: 6,
                                            maximumFractionDigits: 6
                                        })}
                                    </td>
                                    <td>
                                        {item.CostoTotalSaldo.toLocaleString("en", {
                                            minimumFractionDigits: 6,
                                            maximumFractionDigits: 6
                                        })}
                                    </td> 
                                </tr>
                            )
                        })}
                        <tr>
                            <th colSpan="5">TOTALES</th>
                            <td>
                                {this.state.TotalCantidadEntradas.toLocaleString("en", {
                                    minimumFractionDigits: 6,
                                    maximumFractionDigits: 6
                                })}
                            </td>
                            <td>
                                {/*this.state.TotalCostoUnitarioEntradas.toLocaleString("en", {
                                    minimumFractionDigits: 6,
                                    maximumFractionDigits: 6
                                })*/}
                            </td>
                            <td>
                                {this.state.TotalCostoTotalEntradas.toLocaleString("en", {
                                    minimumFractionDigits: 6,
                                    maximumFractionDigits: 6
                                })}
                            </td>
                            <td>
                                {this.state.TotalCantidadSalidas.toLocaleString("en", {
                                    minimumFractionDigits: 6,
                                    maximumFractionDigits: 6
                                })}
                            </td>
                            <td>
                                {/*this.state.TotalCostoUnitarioSalidas.toLocaleString("en", {
                                    minimumFractionDigits: 6,
                                    maximumFractionDigits: 6
                                })*/}
                            </td>
                            <td>
                                {this.state.TotalCostoTotalSalidas.toLocaleString("en", {
                                    minimumFractionDigits: 6,
                                    maximumFractionDigits: 6
                                })}
                            </td>
                            <td>
                                {/*this.state.TotalCantidadSaldo.toLocaleString("en", {
                                    minimumFractionDigits: 6,
                                    maximumFractionDigits: 6
                                })*/}
                            </td>
                            <td>
                                {/*this.state.TotalCostoUnitarioSaldo.toLocaleString("en", {
                                    minimumFractionDigits: 6,
                                    maximumFractionDigits: 6
                                })*/}
                            </td>
                            <td>
                                {/*this.state.TotalCostoTotalSaldo.toLocaleString("en", {
                                    minimumFractionDigits: 6,
                                    maximumFractionDigits: 6
                                })*/}
                            </td>
                        </tr>
                    </tbody>
                </table>
            </React.Fragment>
        )
    }

    render(){
        const kardex = this.state.dataVentas.items
        console.log(kardex)
        const dataExport = this.getDataExportExcel(kardex)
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
                            <div className="KardexDocumento">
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
                            </div>
                            
                            {/* <b className="ml-4">Stock Inicial</b>
                            <div className="KardexDocumento mb-4">       
                                <div className="input__KardexDivSmall">
                                    <input
                                        className="input__linea"
                                        name = "stockInicial"
                                        type = "number"
                                        step = "any"
                                        min = "0"
                                        onChange = {this.handleChange}
                                        value = {this.state.stockInicial}
                                        onFocus = {(e)=>e.target.select()}
                                    />
                                </div>
                            </div> */}

                            {/* <b className="ml-4">Costo de Entradas</b>
                            <div className="KardexDocumento mb-4" >
                                <div className="input__KardexDivSmall">
                                    <input
                                        className="input__linea"
                                        name = "costoInicial"
                                        type = "number"
                                        step = "any"
                                        min = "0"
                                        onChange = {this.handleChange}
                                        value = {this.state.costoInicial}
                                        onFocus = {(e)=>e.target.select()}
                                    />
                                </div>
                            </div> */}

                            <div className="reporteVentasProd">
                                <div className="KardexDocumento mb-4" >
                                <b className="ml-4">*Fecha Inicio</b>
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

                            
                            <div className="KardexDocumento mb-4">
                                <b className="ml-4">*Fecha Fin</b>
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
                            

                            <div className="KardexDocumento">
                                <div className="input__KardexDivSmall">
                                    <BotonLetras 
                                        className = "mr-2"
                                        type="button"
                                        onClick={()=>this.GetKardex()}
                                    >
                                    Cargar
                                    </BotonLetras>

                                    <ExcelFile
                                        element={
                                            <BotonExcel 
                                                type="button" 
                                                title="Guardar Excel" 
                                                style={{display:`${this.state.displayButton}`}}/>
                                        }
                                        filename={`${this.state.nombreProducto} / ${moment(this.state.FechaInicio).format("DD/MM/YYYY")} - ${moment(this.state.FechaFin).format("DD/MM/YYYY")}`}
                                    >
                                        <ExcelSheet
                                            dataSet={dataExport}
                                            name="kardexFile"
                                        >
                                        </ExcelSheet>
                                    </ExcelFile>

                                    <BotonPDF
                                        className = "ml-2 mr-2"  
                                        title="Guardar PDF"
                                        onClick={()=>this.handleSavePDF()}
                                        style={{display:`${this.state.displayButton}`}}
                                    />
                                </div>
                            </div>

                        </div>
                    </div>
                    
                    
                    {this.tabla()}
                    
                </React.Fragment>
            )
        }
    }
}

export default Kardex
