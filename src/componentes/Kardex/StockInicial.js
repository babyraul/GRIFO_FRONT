import React from "react";
import PageLoading from "../PageLoading.js";
import SelectSearch from "react-select-search";
import "../../pages/styles/SelectSearch.css";
import '../styles/Kardex.css';
import { BotonLetras } from "../Plantillas/Botones.js";
import { notificationStockInicial } from "./KardexNotify.js";

class StockInicial extends React.Component{
    constructor(){
        super()
        this.state={
            dataProductos:[],
            isLoading: false,
            error: null,
            IdProducto: null,
            stockInicial:""
        }
        this.handleChange = this.handleChange.bind(this)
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

    handleChange(e) {
        const { name,value } = e.target;
        //console.log(name,value)
        this.setState({
            [name]: parseFloat(value)
        });
        
    }

    handleProductoChange(e){
        //console.log(e.value)
        // console.log(e.name)

        this.setState({ 
            IdProducto: e.value
        });
    }

    async AddStock(){
        this.setState({ loading: true, error: null });
        if (this.state.IdProducto !== null) {
            try {
                notificationStockInicial()
                fetch(`/api/kardex/stockInicial/${this.state.IdProducto}`, {
                    method: "PUT",
                    body: JSON.stringify({
                      stockInicial: this.state.stockInicial
                    }),
                    headers: {
                      Accept: "application/json",
                      "Content-Type": "application/json"
                    }
                })
            } catch (error) {
                this.setState({
                    loading: false,
                    error: error,
                });
                console.log(error)
            }
        }
    }

    render(){
        if (this.state.dataProductos.length == 0) {
            return(
                <React.Fragment>
                    <div>
                        <PageLoading />
                    </div>
                </React.Fragment>
            )
        } else{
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

                            <b className="ml-4">Stock Inicial</b>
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
                            </div>

                            <div className="KardexDocumento">
                                <div className="input__KardexDivSmall">
                                    <BotonLetras 
                                        className = "mr-2"
                                        type="button"
                                        onClick={()=>this.AddStock()}
                                    >
                                    Agregar Stock
                                    </BotonLetras>
                                </div>
                            </div>
                            
                        </div>
                    </div>
                </React.Fragment>
            )
        }
    }
}

export default StockInicial