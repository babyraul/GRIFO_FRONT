import React from "react";
import { Link } from "react-router-dom";
import PageLoading from "../PageLoading.js";
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";
import SelectSearch from "react-select-search";
import "../../pages/styles/SelectSearch.css";
import ListaProductos from "../Preventas/ListaProductos.js";

class Kardex extends React.Component{
    constructor(){
        super()
        this.state={
            dataProductos:[],
            isLoading: false,
            error: null,
            IdProducto: "",
            FechaInicio:"",
            FechaFin:"",
            data:{
                items:[]
            },
            lista:{
                items:[]
            }
        }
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
        return productos.map(producto => {
            //console.log(producto)
            return { name: producto.nombre, value: producto.id };
        });
    }

    handleProductoChange(e){
        //console.log(e.value)
        this.setState({ IdProducto: e.value });
    }
    
    FechaChange(e) {
        const { name,value } = e.target;
        console.log(value)
        this.setState({
            [name]: value
        });
    }

    async GetKardex(){
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(
                `/api/kardex/getProductoKardex/IdProducto=${this.state.IdProducto}&FechaInicio=${this.state.FechaInicio}&FechaFin=${this.state.FechaFin}`
            )/*.then(res => res.json())
            .then(data => console.log(data))
            .catch(err => console.log(err));*/
            const items = await response.json();
            // console.log(items)
            this.setState({
                data:items
            })
            await this.MostrarListaSalidas(this.state.data.items)

        } catch (error) {
            this.setState({
                loading: false,
                error: error,
              });
            }
    }

    MostrarListaSalidas = async(items) => {
        console.log(items)
        let lista = items.map(item=>({
            ...item,
            CantidadEntrada:0,
            CostoUnitarioEntrada:0,
            CostoTotalEntrada:0,
            CostoUnitarioSalida:0,
            CostoTotalSalida:0,
            CantidadSaldo:0,
            CostoUnitarioSaldo:0,
            CostoTotalSaldo:0
        }))
        this.state.lista.items.push(lista)
        this.setState(this.state.lista)
        // debugger
    }

    render(){
        return(
            <React.Fragment>
                <SelectSearch
                    name="IdProducto"
                    value={this.state.IdProducto}
                    onChange={(e)=>this.handleProductoChange(e)}
                    options={this.ListaProductos(this.state.dataProductos)}
                    className="select-search-box"
                    placeholder="Seleccionar Producto"
                    required
                />
                
                <label>Fecha Inicio</label>
                <input
                    className="FechaInicio"
                    name="FechaInicio"
                    onChange={(e)=>this.FechaChange(e)}
                    type="date"
                    value={this.state.FechaInicio}
                    required
                />
                <label>Fecha Fin</label>
                <input
                    className="FechaFin"
                    name="FechaFin"
                    onChange={(e)=>this.FechaChange(e)}
                    type="date"
                    value={this.state.FechaFin}
                    required
                />
                <button onClick={()=>this.GetKardex()}>Cargar</button>
                
            </React.Fragment>
        )
    }
}

export default Kardex
