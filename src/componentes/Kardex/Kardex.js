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
            data:[],
            isLoading: false,
            error: null,
            IdProducto: ""
        }
    }

    componentDidMount(){
        this.getProductos();
        this.setState({ isLoading: true });
    }

    async getProductos() {
        await fetch("/api/productos")
          .then(response => response.json())
          .then(data => this.setState({ data: data.productos, isLoading: false }))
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
        console.log(e.value)
        this.setState({ IdProducto: e.value });
    }

    render(){
        return(
            <React.Fragment>
                <SelectSearch
                    name="IdProducto"
                    value={this.state.IdProducto}
                    onChange={(e)=>this.handleProductoChange(e)}
                    options={this.ListaProductos(this.state.data)}
                    className="select-search-box"
                    placeholder="Seleccionar Producto"
                    //required
                />
                
            </React.Fragment>
        )
    }
}

export default Kardex
