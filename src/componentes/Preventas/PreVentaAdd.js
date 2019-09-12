import React from "react";
import "react-moment";
import PageLoading from "../PageLoading.js";
import {Link} from 'react-router-dom'
import '../styles/PreVenta.css';

class PreVentaAdd extends React.Component{
    constructor(){
        super();
        this.state = {
            loading: true,
            error: null,
            buscar:"",
            IdCliente:"",
            Estado:"",
            IdPuntoVenta:1,
            IdEmpresa:1,//...
            dataProductos: {
                productos:[]
            }
        }
        this.getProductos = this.getProductos.bind(this);
        this.handleChange = this.handleChange.bind(this);
    }

    componentDidMount = () => {
        
        this.getProductos();
      };

    getProductos = async () =>{
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/preVentas/${this.state.IdEmpresa}`);
            const productos = await response.json();
            this.setState({
                loading: false,
                dataProductos: productos
            });
        } catch (error) {
            this.setState({ loading: false, error: error });
        }
        //console.log(this.state.dataProductos)
    }

    handleChange = (e) => {
        this.setState({
            buscar: e.target.value
        });
    }

    render(){

        if (this.state.dataProductos.productos===0){
            return(
                <React.Fragment>
                    <div className="p-5">
                        <div className="row form-group">
                        <input type="text" placeholder="Buscar" value={this.state.buscar}
                            onChange={this.handleChange}/>
                        </div>         
                    </div>
                    <div>
                        <PageLoading />
                    </div>
                </React.Fragment>
            )
        }else{
            const filtrarProductos = this.state.dataProductos.productos.filter((productos) => {
                return productos.NombreProdYPresent.concat(productos.Codigo).toLowerCase().includes(this.state.buscar.toLowerCase())
            })
            
            if(this.state.error){
                return `Error: ${this.state.error.message}`;
            }

            if (filtrarProductos.length===0) {
                return(
                    <React.Fragment>
                        <div className="p-5">
                            <div className="row form-group">
                                <input type="text" placeholder="Buscar" value={this.state.buscar}
                                    onChange={this.handleChange}/>
                            </div>
                            <div className="row">
                                <p>No hay coincidencias</p>
                            </div>
                        </div>
                        
                    </React.Fragment>
                )
            }

            return(
                <React.Fragment>
                    <div className="p-5">
                        <div className="row form-group">
                        <input type="text" placeholder="Buscar" value={this.state.buscar}
                            onChange={this.handleChange}/>
                        </div>
                        <div className="row">
                            <div id="tableProdPreventa">
                                <table className="table table-hover">
                                    <tbody>
                                        {
                                            filtrarProductos.map(producto=>{
                                                return(
                                                    <tr key={producto.IdPresentacion}>
                                                        <td>{producto.Codigo}</td>
                                                        <td>{producto.NombreProdYPresent}</td>
                                                        <td>{producto.precio}</td>
                                                    </tr>
                                                )
                                            })
                                        }
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </React.Fragment>
            )
        }
    }

}
export default PreVentaAdd