import React from "react";
import PageLoading from "../PageLoading.js";
import SelectSearch from "react-select-search";
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from "match-sorter";
import "../../pages/styles/SelectSearch.css";
import '../styles/Kardex.css';
import { BotonLetras, BotonUp, BotonCancelar } from "../Plantillas/Botones.js";
import { notificationStockInicial } from "./KardexNotify.js";
import "react-moment";
import moment from "moment";

class StockInicial extends React.Component{
    constructor(){
        super()
        this.state={
            data:{
                productos:[]
            },
            isLoading: true,
            error: null,
            IdProducto: null,
            stockInicial:""
        }
        this.handleChange = this.handleChange.bind(this)
        this.getProductos = this.getProductos.bind(this)
        this.renderEditable = this.renderEditable.bind(this)
        // this.handleProductoChange = this.handleProductoChange.bind(this)
    }

    componentDidMount(){
        this.getProductos();
        //this.setState({ isLoading: true });
    }

    async getProductos() {
        
        try {
            const response = await fetch("/api/kardex/stocksProductos");
            const data = await response.json();
            
            this.setState({
                isLoading: false,
                data: data
            });
          } catch (error) {
            this.setState({ isLoading: false, error: error });
          }
    }

    handleChange(e) {
        const { name,value } = e.target;
        //console.log(name,value)
        this.setState({
            [name]: parseFloat(value)
        });
        
    }

    async AddMA (item) {
        //this.setState({ isLoading: true, error: null });
        if (item.Stock>0) {
            try {
                const config = {
                    method: 'POST',
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        IdMovimientoAlmacen: 1,
                        Numero: "",
                        FechaRegistro: moment(new Date()).format("YYYY-MM-DD"),
                        FechaMovimiento: moment(new Date()).format("YYYY-MM-DD"),
                        Glosa: "Stock Inicial",
                        IdTipoTransaccionAlmacen: 16,
                        IdAlmacen: null,
                        IdTipoDocumentoSunat: null,
                        NroDocumentoSunat: null,
                        IdOrdenCompra: null,
                        NroOrdenCompra: null,
                        Estado: "Procesado",
                        IdProveedor: null
                    })
                };
                const responseMA = await fetch(`/api/movimientosalmacen/add/`, config);
                const rpta = await responseMA.json();
                //console.log(rpta[0][0][0].estado) //El nuevo Id de MA (en string)

                this.AddDetalleMA( parseInt(rpta[0][0][0].estado),item )

            } catch (error) {
                this.setState({
                    isLoading: false,
                    error: error,
                  });
                console.log(error)
            }
        }
    }

    async AddDetalleMA (IdMovimientoAlmacen, item){
        try {
            const config = {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    IdDetalleMovimientosAlmacen: "1",
                    FechaCaducidad: null,
                    IdMovimientoAlmacen: IdMovimientoAlmacen,
                    IdProducto: item.IdProducto,
                    IdLote: null,
                    IdPresentacion: item.IdPresentacion,
                    IdUnidad: null,
                    IdStock: item.IdStock,
                    Cantidad: parseFloat(item.Stock),
                    Precio: item.Precio,
                    Total: parseFloat(item.Precio) * parseFloat(item.Stock),
                })
            };
            const response = await fetch(`/api/movimientosalmacen/detallemovimiento/add/`, config);
            const rpta = await response.json();

            this.AddStock(item)

        } catch (error) {
            this.setState({
                isLoading: false,
                error: error,
              });
            console.log(error)
        }
    }

    async AddStock(item){
        
        if (parseFloat(item.Stock) > 0) {
            try {
                fetch(`/api/kardex/editStockCompromPreV/${item.IdStock}`,{
                    method:"PUT",
                    body: JSON.stringify({
                        variacionStock: parseFloat(item.Stock)
                    }),
                    headers: {
                      Accept: "application/json",
                      "Content-Type": "application/json"
                    }
                })

                this.ProductoConStockInicial(item)
            } catch (error) {
                this.setState({
                    isloading: false,
                    error: error,
                });
                console.log(error)
            }
        }
    }

    async ProductoConStockInicial(item){
        this.setState({ isLoading: false, error: null });
        try {
            fetch(`/api/productos/editProdStockInicial`,{
                method:"PUT",
                body: JSON.stringify({
                    IdProducto: item.IdProducto
                }),
                headers: {
                  Accept: "application/json",
                  "Content-Type": "application/json"
                }
            })
            await this.getProductos()
        } catch (error) {
            this.setState({
                isloading: false,
                error: error,
            });
            console.log(error)
        }
    }

    async ProcesarTodo(){
        const items = this.state.data.productos

        for (let i = 0; i < items.length; i++) {
            
            this.AddMA(items[i])
            
        }
    }

    renderEditable = (cellInfo) => {
        const cellValue = this.state.data.productos[cellInfo.index][cellInfo.column.id];
    
        return (
            <React.Fragment>
                <input
                    placeholder="stock inicial"
                    name="input"
                    type = "number"
                    step = "any"
                    min = "0"
                    onChange={this.handleInputChange.bind(null, cellInfo)}
                    onFocus = {(e)=>e.target.select()}
                    value={cellValue}
                    style={{ width:"100%"}}
                />
            </React.Fragment>
        );
    };

    handleInputChange = (cellInfo, event) => {
        let data = this.state.data.productos;
        data[cellInfo.index][cellInfo.column.id] = event.target.value;
    
        this.setState(this.state.data);
        
    };

    render(){
        console.log(this.state.data)
        if (this.state.data.length == 0) {
            return(
                <React.Fragment>
                    <div>
                        <PageLoading />
                    </div>
                </React.Fragment>
            )
        } else{
            const data = this.state.data.productos
            return(
                <React.Fragment>

                    <div className="preventa__cliente mt-1">
                        <BotonCancelar 
                            onClick={this.props.history.goBack}
                            className="mr-2 ml-4"
                        />

                        <BotonLetras
                            onClick={()=>this.ProcesarTodo()}
                            className="mt-1"
                        >Procesar Todo
                        </BotonLetras>
                    </div>
                    
                    <div className="kardex__container">

                        <div className="kardex">

                            <div className="KardexDocumento">
                                <ReactTable
                                    data={data}
                                    filterable
                                    defaultFilterMethod={(filter, row) =>
                                      String(row[filter.id]) === filter.value
                                    }
                                    columns={[
                                        {
                                            Header: "Código",
                                            id: "Codigo",
                                            // accessor: "Codigo",
                                            headerClassName: "",
                                            width:100,
                                            accessor: d => d.Codigo,
                                            filterMethod: (filter, rows) =>
                                              matchSorter(rows, filter.value, { keys: ["Codigo"] }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Nombre",
                                            id: "Nombre",
                                            // accessor: "Nombre",
                                            headerClassName: "",
                                            width:300,
                                            accessor: d => d.Nombre,
                                            filterMethod: (filter, rows) =>
                                              matchSorter(rows, filter.value, { keys: ["Nombre"] }),
                                            filterAll: true
                                        },
                                        {
                                            Header: "Precio Costo",
                                            id: "Precio",
                                            // accessor: "Precio",
                                            headerClassName: "",
                                            width:100,
                                            accessor: d => d.Precio,
                                            filterMethod: (filter, rows) =>
                                              matchSorter(rows, filter.value, { keys: ["Precio"] }),
                                            filterAll: true,
                                            getProps: (state, rowInfo, column) => {
                                                return {
                                                  style: {
                                                    textAlign: "right"                       
                                                  }
                                                };
                                            }
                                        },
                                        {
                                            filterable:false,
                                            Header: "Cantidad",
                                            id: "Stock",
                                            // accessor: "Stock",
                                            headerClassName: "",
                                            width:100,
                                            accessor: d => d.Stock,
                                            Cell:this.renderEditable
                                        },
                                        {
                                            Header: "",
                                            filterable:false,
                                            headerClassName: "",
                                            width:80,
                                            Cell: original => {
                                              return (
                                                <BotonUp
                                                    title="Agregar Stock Inicial"
                                                    onClick={()=>this.AddMA(original.original)}
                                                />
                                              );
                                            }
                                        }
                                    ]}
                                    defaultPageSize={50}
                                    //pageSize={10}
                                    className="-striped -highlight"
                                    // Text de paginación
                                    previousText="Anterior"
                                    nextText="Siguiente"
                                    loadingText="Cargando..."
                                    noDataText="No se encontraron registros"
                                    pageText="Página"
                                    ofText="de"
                                    rowsText="filas"
                                    pageSizeOptions={[5, 10, 20, 25, 50, 100]}
                                />
                            </div>
                            
                        </div>
                    </div>
                </React.Fragment>
            )
        }
    }
}

export default StockInicial