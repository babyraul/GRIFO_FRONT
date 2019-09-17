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
            },
            filtroTipoStock:1,
            dataDetalle:{
                item:[]
            },
            detallePreventa:{
                detalleItem:[
                    {Cantidad:1,
                    Monto:0}
                ]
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
        console.log(this.state.dataProductos)
    }

    handleChange = (e) => {
        this.setState({
            buscar: e.target.value
        });
    }

    TipoStockChange = e => {
        this.setState({ filtroTipoStock: e.target.value });
        //console.log(this.state.filtroTipoStock);
    };

    GetProductoInList(/*e*/item){
        
        this.state.dataDetalle.item.push(item)
        this.setState(this.state.dataDetalle.item)
        //console.log(e.target.value)
        console.log(this.state.dataDetalle.item)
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
                return productos.NombreProducto.concat(" - ",productos.NombrePresentacion)
                    .toLowerCase().includes(this.state.buscar.toLowerCase()) &&
                    productos.IdTipoStock==this.state.filtroTipoStock
            })
            
            if(this.state.error){
                return `Error: ${this.state.error.message}`;
            }

            if (filtrarProductos.length===0) {
                return(
                    <React.Fragment>
                        <div className="p-5">
                            <div className="row form-group">
                                <input type="text" placeholder="Buscar" 
                                    className="PreVBuscarProducto col-6" value={this.state.buscar}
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
                        <div className="col-12">
                            <div className="row">
                                <div id="tableProdPreventa">
                                    <table className="table table-hover">
                                        <tbody>
                                            {
                                                this.state.dataDetalle.item.map(item=>{
                                                    return(
                                                        <tr key={item.IdStock}>
                                                            <td>
                                                                <div>{item.NombreProducto}</div>
                                                                <div>
                                                                    <input type="number" 
                                                                        style={{ backgroundColor: '#BBBBBB'}}
                                                                        step="any"
                                                                        min="0"
                                                                        max="999999.999999"

                                                                        />
                                                                    <input type="number" 
                                                                        style={{ backgroundColor: '#2E60FA', color:'white'}}
                                                                        step="any"
                                                                        min="0"
                                                                        max="999999.999999"/>
                                                                </div>
                                                            </td>
                                                        </tr>
                                                    )
                                                })
                                            }
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div className="row form-group">
                                <input type="button" value='1' onClick={()=>console.log(1)}></input>
                                <input type="button" value='2' onClick={()=>console.log(2)}></input>
                                <input type="button" value='3' onClick={()=>console.log(3)}></input>
                            </div>
                            <div className="row form-group">
                                <input type="button" value='4' onClick={()=>console.log(4)}></input>
                                <input type="button" value='5' onClick={()=>console.log(5)}></input>
                                <input type="button" value='6' onClick={()=>console.log(6)}></input>
                            </div>
                            <div className="row form-group">
                                <input type="button" value='7' onClick={()=>console.log(7)}></input>
                                <input type="button" value='8' onClick={()=>console.log(8)}></input>
                                <input type="button" value='9' onClick={()=>console.log(9)}></input>
                            </div>
                            <div className="row form-group">
                                <input type="button" value='C' onClick={()=>console.log('C')}></input>
                                <input type="button" value='0' onClick={()=>console.log(0)}></input>
                                <input type="button" value='.' onClick={()=>console.log(`.`)}></input>
                            </div>
                            <div className="row form-group">
                                <input type="text" placeholder="Buscar" className="PreVBuscarProducto col-3" value={this.state.buscar}
                                    onChange={this.handleChange}/>
                                <select className="btn btn-outline-dark dropdown-toggle col-3 ml-2" aria-haspopup="true"
                                    name="filtroTipoStock" value={this.state.filtroTipoStock} onChange={this.TipoStockChange}>
                                    <option value="1">Con Comprobante</option>
                                    <option value="2">Sin Comprobante</option>
                                </select>
                            </div>
                            <div className="row">
                                <div id="tableProdPreventa">
                                    <table className="table table-hover">
                                        <tbody>
                                            {
                                                filtrarProductos.map(producto=>{
                                                    return(
                                                        <tr key={producto.IdStock}>
                                                            <td bgcolor="#BBBBBB">{producto.Codigo}</td>
                                                            <td>{producto.NombreProducto} - {producto.NombrePresentacion}</td>
                                                            <td bgcolor="#2E60FA">
                                                                <div style={{ color: 'white'}}>
                                                                    Precio:
                                                                </div>
                                                                <div style={{ color: 'white'}}/*style={{backgroundColor: "#2E60FA"}}*/>
                                                                    <h2 >{producto.Precio}</h2>
                                                                </div>
                                                                <div style={{ color: 'white'}}>
                                                                    Stock: {producto.Stock}
                                                                </div>
                                                            </td>
                                                            <td>
                                                                <button type="button" className="btn btn-primary" title="Agregar"
                                                                    onClick={()=>this.GetProductoInList(producto)}>
                                                                    <i className="fa fa-shopping-cart" title="Agregar"></i>
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    )
                                                })
                                            }
                                        </tbody>
                                    </table>
                                </div>
                            </div>    
                        </div>
                        
                    </div>
                </React.Fragment>
            )
        }
    }

}
export default PreVentaAdd