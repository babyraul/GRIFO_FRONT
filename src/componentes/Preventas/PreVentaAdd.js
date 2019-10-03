import React from "react";
import "react-moment";
import PageLoading from "../PageLoading.js";
// import {Link} from 'react-router-dom'
import '../styles/PreVenta.css';
import { connect } from "react-redux";
import Keyboard from "react-simple-keyboard";
//import "react-simple-keyboard/build/css/index.css";
import ModalCliente from '../clientes/ClienteModal';
import ClienteNuevo from '../clientes/ClientesNuevo';

const mapStateToProps = state => {
    
    return {
        sesion: state.sesion
    };
};

class PreVentaAdd extends React.Component{
    constructor(){
        super();
        this.state = {
            /******************
            **PARA EL TECLADO**
            ***********/
            inputName: "",
            inputTeclado:{},
            item:{},
            //*****************/
            loading: true,
            error: null,
            buscar:"",
            IdCliente:"",
            Estado:"no procesado",
            IdPuntoVenta:1,
            IdEmpresa:"",
            dataProductos: {
                productos:[]
            },
            Documento:"",
            filtroTipoStock:1,
            dataDetalle:{
                item:[]
            },
            detallePreventa:{
                detalleItem:[]
            },
            dataCliente:[],
            modalClienteIsOpen:false,
            totalMonto:0,
            newPreventaId:"",
            IdAlmacen:1,
            Tipo:"contado",
            Codigo:"ABC",
            IdMoneda:1,
            TipoCambio:1,
            TasaIGV:1,
            TasaICBPER:1,
            Descuento:1,
            Total:1
        }
        this.getProductos = this.getProductos.bind(this);
        this.handleChange = this.handleChange.bind(this);
        this.DocChange = this.DocChange.bind(this)
        this.TipoStockChange = this.TipoStockChange.bind(this)

    }
    
    componentDidMount = async () => {
        const datosSesion =await this.props.sesion.promiseGetSesion
        //console.log(datosSesion)
        this.setState({IdEmpresa:datosSesion.IdEmpresa})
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

    TipoStockChange = e => {
        this.setState({ filtroTipoStock: parseInt(e.target.value) });
        //console.log(this.state.dataProductos);
    };

    DocChange = (e) => {

        this.setState({
            Documento: e.target.value
        });
        
    }

    /* ***********************************************
     * FUNCIONES PARA EL TECLADO NUMERICO EN PANTALLA 
     * *****************INICIO*********************
     * ***********************************************/

    onChangeAll = inputObj => {
        
        if (inputObj.Cantidad) {
            const listaItems= this.state.detallePreventa.detalleItem
            const key=listaItems.indexOf(this.state.item)
            
            if (listaItems[key]) {
                listaItems[key].Cantidad=parseFloat(inputObj.Cantidad)
            this.setState(this.state.detallePreventa)
            }
            
        }

        this.setState({
          inputTeclado: inputObj,
          Documento: inputObj.Documento
        });
        
    
        //console.log("onchangeall", inputObj);
        

    };

    setActiveInput = (item,inputName) => {

        //console.log(item)
        this.setState({
          inputName: inputName,
          item:item
        }/*, () => {
          //console.log("Active input", inputName);
          //console.log(this.state.item.Cantidad)
        }*/);
        
    }

    setActiveInputDoc = (inputName) => {

        this.setState({
          inputName: inputName
        }/*, () => {
          console.log("Active input", inputName);
        }*/);
        //console.log(item)
    }

    /* ************************************ 
     * FUNCIONES PARA EL TECLADO NUMERICO EN PANTALLA
     * ****************FIN*****************
     * ************************************/

    AddProductoInList(/*e*/item){
        
        //console.log(item)
        this.state.dataDetalle.item.push(item)
        this.setState(this.state.dataDetalle)

        const listaItems= this.state.detallePreventa.detalleItem
        const key=listaItems.indexOf(item)
        const findItemArray= listaItems.find(function(findItem){
            return(findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion)
        })

        //si el elemento no existe en el array, lo agrega
        if (!findItemArray) {
            //nuevo array con cantidad y monto agregado al elemento
            let detProd=this.state.dataDetalle.item.map(dp=>({...dp,Cantidad:1,Monto:dp.Precio}))
            
            //se agrega al state solo el ultimo elemento de detprod q es e ultimo agregado
            this.state.detallePreventa.detalleItem.push(detProd[detProd.length-1])
            this.setState(this.state.detallePreventa)
            this.montoTotalDetalle(this.state.detallePreventa.detalleItem) 
        }else{//si ya existe aumenta cantidad en 1
            findItemArray.Cantidad++
            findItemArray.Monto=findItemArray.Cantidad*findItemArray.Precio
            this.setState(this.state.detallePreventa)
            this.montoTotalDetalle(this.state.detallePreventa.detalleItem) 
        }

        //console.log(this.state.detallePreventa.detalleItem)
        //console.log(detProd)
        
    }

    RemoveProductoInList(item){
        //console.log(item)
        this.state.dataDetalle.item.splice(this.state.dataDetalle.item.indexOf(item),1)
        this.setState(this.state.dataDetalle)

        this.state.detallePreventa.detalleItem.splice(this.state.detallePreventa.detalleItem.indexOf(item),1)
        this.setState(this.state.dataDetalle)
        this.montoTotalDetalle(this.state.detallePreventa.detalleItem)
        //console.log(this.state.detallePreventa)
        //console.log(this.state.dataDetalle)
    }

    AgregarCantidadDet(item){
        //console.log(this.state.detallePreventa.detalleItem.indexOf(item))

        const listaItems= this.state.detallePreventa.detalleItem
        const key=listaItems.indexOf(item)

        listaItems[key].Cantidad++

        listaItems[key].Monto=listaItems[key].Cantidad*listaItems[key].Precio
        this.setState(this.state.detallePreventa)
        //console.log(this.state.detallePreventa)
        this.montoTotalDetalle(listaItems)

    }

    RestarCantidadDet(item){
        //console.log(this.state.detallePreventa.detalleItem.indexOf(item))
        const listaItems= this.state.detallePreventa.detalleItem
        const key=listaItems.indexOf(item)

        if (listaItems[key].Cantidad>1) {
            listaItems[key].Cantidad--

            listaItems[key].Monto=listaItems[key].Cantidad*listaItems[key].Precio
            this.setState(this.state.detallePreventa)
            //console.log(this.state.detallePreventa)
            this.montoTotalDetalle(listaItems)
        }
        
    }

    TraerClientePorDoc = async (DNI) => {
        //console.log(DNI)
        try {
            fetch(`/api/preVentas/traerCliente/${DNI}`)
            .then(res => res.json())
            .then(data => {
                //console.log(data[0].IdCliente);
                this.setState({
                loading:false,
                //si existe el cliente es = a data[0] y si no, 'no exite'
                dataCliente:data[0]? data[0] : 'No existe en la Base de Datos',
                IdCliente:data[0]? data[0].IdCliente : 'No existe en la Base de Datos'
                
                });
                //console.log(this.state.dataCliente)
            });
            
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
              });
        }
    }

    handleCloseModal = () => {
        this.setState({modalClienteIsOpen:false})
    }

    handleClickNuevo = ()=>{
        this.setState({
            modalClienteIsOpen:true,
            itemcliente:{
                ... this.state.itemcliente,
                idcliente: null,
            }
        })
        
    }
    
    InputCantidadDetalleChange = (event,item) => {
        const listaItems= this.state.detallePreventa.detalleItem
        const key=listaItems.indexOf(item)
        
        const {value } = event.target;

        listaItems[key].Cantidad=value
        
        listaItems[key].Monto=value*listaItems[key].Precio

        //console.log(listaItems[key].Monto)
        this.setState(this.state.detallePreventa)

        this.montoTotalDetalle(listaItems)
    };

    InputMontoChange = (event,item)=>{
        const listaItems= this.state.detallePreventa.detalleItem
        const key=listaItems.indexOf(item)
        
        const {value } = event.target;

        listaItems[key].Monto=parseFloat(value)

        this.setState(this.state.detallePreventa)
        this.montoTotalDetalle(listaItems)
        //console.log(listaItems[key])
        
    }

    montoTotalDetalle=(items)=>{

        //sacar el monto total sin usar for
        const montoTotal = (total, {Monto}) => total + Monto
        this.setState({
            totalMonto: items.reduce(montoTotal,0)
        })
        
        //console.log(this.state.totalMonto)
    }

    PagarPreVenta(e){
        //console.log(this.state)
        this.setState({ loading: true, error: null });
        
        try {
            fetch("/api/preVentas/add",{
                method: "POST",
                body: JSON.stringify({
                    IdCliente:this.state.IdCliente,
                    Estado:this.state.Estado,
                    IdPuntoVenta:this.state.IdPuntoVenta,
                    Tipo:this.state.Tipo,
                    Codigo:this.state.Codigo,
                    IdMoneda:this.state.IdMoneda,
                    TipoCambio:this.state.TipoCambio,
                    TasaIGV:this.state.TasaIGV,
                    TasaICBPER:this.state.TasaICBPER,
                    Descuento:this.state.Descuento,
                    Total:this.state.totalMonto
                }),
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json"
                }
            }).then(res => res.json())
                .then(data => {//trae el nuevo idpreventa, resultado del stored procedure
                    this.setState({
                        newPreventaId:data
                    })
                this.AddDetallePreVenta(this.state.newPreventaId)
                })
                .catch(err => console.log(err));
            
        } catch (error) {
            this.setState({
                loading: false,
                error: error
            });
        }
    }

    AddDetallePreVenta=(newPreventaId)=>{
        this.setState({ loading: true, error: null });
        //console.log(this.state.newPreventaId)
        //console.log(this.state.detallePreventa.detalleItem)
        const items=this.state.detallePreventa.detalleItem
        for (let i = 0; i < items.length; i++) {
            //console.log(items[i])  
            try {
                fetch("/api/preVentas/addDetalle",{
                    method: "POST",
                    body: JSON.stringify({
                        IdPreventa:newPreventaId,
                        Cantidad:items[i].Cantidad,
                        Monto:items[i].Monto,
                        IdStock:items[i].IdStock,
                        IdPresentacion:items[i].IdPresentacion,
                        IdAfectacionIgv:items[i].IdAfectacionIgv,
                        Descuento:0
                    }),
                    headers: {
                        Accept: "application/json",
                        "Content-Type": "application/json"
                    }
                })
            } catch (error) {
                this.setState({
                    loading: false,
                    error: error
                });
            }   
        }
        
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
            const filtrarProductos = this.state.dataProductos.productos.filter((Listproductos) => {
                return (
                    Listproductos.NombreProducto.concat(Listproductos.NombrePresentacion)
                    .concat(Listproductos.CodigoBarra).concat(Listproductos.Codigo)
                    .toLowerCase().includes(this.state.buscar.toLowerCase()) &&
                    Listproductos.IdTipoStock==this.state.filtroTipoStock && Listproductos.IdPrecioPlantilla==2
                    && Listproductos.IdAlmacen == this.state.IdAlmacen
                )
            })
            //console.log(filtrarProductos)
            
            if(this.state.error){
                return `Error: ${this.state.error.message}`;
            }

            if (filtrarProductos.length===0) {
                return(
                    <React.Fragment>
                        <div className="p-4">
                    <div className="row justify-content-md-center">
                        <div className="col col-lg-12">
                            <div className="row form-group col-12">
                            <div className="col-4">
                                    <input
                                        className="mb-1"
                                        name="Documento"
                                        onChange={this.DocChange}
                                        type="text"
                                        value={this.state.Documento}
                                        placeholder="DNI/RUC"
                                        onFocus={()=>this.setActiveInputDoc("Documento")}
                                        //onBlur={()=>this.setState({inputName:""})} //cuando no esta focus
                                    />
                                    <div>{this.state.dataCliente.RazonSocial}</div>
                                    <div className="mb-1">
                                        <button
                                            onClick={()=>this.TraerClientePorDoc(this.state.Documento)}
                                            className="btn btn-success"
                                            title="Traer Datos por DNI (Puede demorar)"                                        
                                        >
                                            <i
                                            className="fa fa-search"
                                            title="Traer Datos por DNI (Puede demorar)"
                                            ></i>  
                                        </button>
                                        <button 
                                            className="btn btn-primary ml-1" 
                                            onClick={this.handleClickNuevo} 
                                            title="Nuevo Cliente">
                                            <i className="fa fa-plus" title="Nuevo Cliente"></i> 
                                        </button>
                                        <i className="ml-1 fa fa-eye" title=" ver opciones"                              
                                            data-toggle="collapse" 
                                            data-target="#collapseExample" 
                                            aria-expanded="false" 
                                            aria-controls="collapseExample"
                                        ></i>
                                    </div>
                                    <div id="tableDetProdPreventa">
                                        <table className="table table-hover">
                                            <tbody>
                                                {
                                                    this.state.detallePreventa.detalleItem.map(DetItem=>{
                                                        return(
                                                            <tr key="{DetItem.IdStock}">
                                                                <td>
                                                                    <div style={{fontSize:"14px"}}>{DetItem.NombreProducto}-{DetItem.NombrePresentacion}</div>
                                                                    <div className="row form-group col-12">
                                                                        <div className="">
                                                                            <input type="number" 
                                                                                style={{ backgroundColor: '#BBBBBB'}}
                                                                                step="any"
                                                                                min="1"
                                                                                max="999999.999999"
                                                                                name="Cantidad"
                                                                                className="inputCantidadDet col-4"
                                                                                value={DetItem.Cantidad}
                                                                                onChange={(e)=>this.InputCantidadDetalleChange(e,DetItem)}
                                                                                onFocus={()=>{
                                                                                    this.setActiveInput(DetItem,"Cantidad");
                                                                                }}//cuando esta focus
                                                                                
                                                                            />
                                                                            <input type="number" 
                                                                                style={{ backgroundColor: '#2E60FA', color:'white'}}
                                                                                step="any"
                                                                                min="0"
                                                                                max="999999.999999"
                                                                                value={DetItem.Monto}
                                                                                onChange={(e)=>this.InputMontoChange(e,DetItem)}
                                                                                name="Monto"
                                                                                className="inputMontoDet col-5"
                                                                                onFocus={()=>this.setActiveInput(DetItem,"Monto")}
                                                                            />
                                                                        </div>
                                                                        <div className="collapse" id="collapseExample">
                                                                            <button type="button" className="btn btn-success mr-2" title="Sumar"
                                                                                onClick={()=>this.AgregarCantidadDet(DetItem)}>
                                                                                <i className="fa fa-plus" title="Sumar"></i>
                                                                            </button>
                                                                            <button type="button" className="btn btn-danger mr-2" title="Restar"
                                                                                onClick={()=>this.RestarCantidadDet(DetItem)}>
                                                                                <i className="fa fa-minus" title="Restar"></i>
                                                                            </button>
                                                                            <button type="button" className="btn btn-secondary" title="Remover"
                                                                                onClick={()=>this.RemoveProductoInList(DetItem)}>
                                                                                <i className="fa fa-trash-alt" title="Remover"></i>
                                                                            </button>
                                                                        </div>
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
                                <div className="col-3">
                                    <Keyboard
                                        keyboardRef={r => (this.keyboard = r)}
                                        layout={{
                                            'default': [
                                                "1 2 3", "4 5 6", "7 8 9", "{bksp} 0 ."
                                            ]
                                        }}
                                        display={{
                                            '{bksp}': `x`,
                                        }}
                                        inputName={this.state.inputName}
                                        onChangeAll={inputObj => this.onChangeAll(inputObj)}
                                        //onKeyPress={button => this.onKeyPress(button)}
                                    />
                                    <div className="mt-3">
                                        <h2>Total: {this.state.totalMonto}</h2>
                                    </div>
                                </div>
                                <div className="col-5">
                                    <div className="row form-group">
                                        <input type="text" placeholder="Buscar" className="PreVBuscarProducto" value={this.state.buscar}
                                            onChange={this.handleChange} autoFocus/>
                                        <select className="filtroTipoStock"
                                            value={this.state.filtroTipoStock} onChange={this.TipoStockChange}>
                                            <option value="1">Con Comprobante</option>
                                            <option value="2">Sin Comprobante</option>
                                        </select>
                                    </div>
                                    <div className="row form-group">
                                        <div id="tableProdPreventa">
                                            <table className="table table-hover">
                                                <tbody>
                                                    <tr>
                                                        <td>No se encontraron coincidencias</td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>
                                    </div> 
                                </div>
                            </div>
                            {<ModalCliente  isOpen={this.state.modalClienteIsOpen} onClose={this.handleCloseModal}
                                title="NUEVO CLIENTE" >
                                <ClienteNuevo onClose={this.handleCloseModal} /*listaClientes={this.listaClientes}*//>
                            </ModalCliente>}
                        </div>
                    </div>  
                    </div>
                    
                    </React.Fragment>
                )
            }

            return(
                <React.Fragment>
                    {/* {console.log(this.props.sesion)} */}
                    <div className="p-4">
                    <div className="row justify-content-md-center">
                        <div className="col col-lg-12">
                            <div className="row form-group col-12">
                                <div className="col-4">
                                    <input
                                        className="mb-1"
                                        name="Documento"
                                        onChange={this.DocChange}
                                        type="text"
                                        value={this.state.Documento}
                                        placeholder="DNI/RUC"
                                        required
                                        onFocus={()=>this.setActiveInputDoc("Documento")}
                                        //onBlur={()=>this.setState({inputName:""})} //cuando no esta focus
                                    />
                                    <div>{this.state.dataCliente.RazonSocial}</div>
                                    <div className="mb-1">
                                        <button
                                            onClick={()=>this.TraerClientePorDoc(this.state.Documento)}
                                            className="btn btn-success"
                                            title="Traer Datos por DNI (Puede demorar)"                                        
                                        >
                                            <i
                                            className="fa fa-search"
                                            title="Traer Datos por DNI (Puede demorar)"
                                            ></i>  
                                        </button>
                                        <button 
                                            className="btn btn-primary ml-1" 
                                            onClick={this.handleClickNuevo} 
                                            title="Nuevo Cliente">
                                            <i className="fa fa-plus" title="Nuevo Cliente"></i> 
                                        </button>
                                        <i className="ml-1 fa fa-eye" title="ver opciones"                             
                                            data-toggle="collapse" 
                                            data-target="#collapseExample" 
                                            aria-expanded="false" 
                                            aria-controls="collapseExample"
                                        ></i>
                                    </div>
                                    <div id="tableDetProdPreventa">
                                        <table className="table table-hover">
                                            <tbody>
                                                {
                                                    this.state.detallePreventa.detalleItem.map(DetItem=>{
                                                        return(
                                                            <tr key="{DetItem.IdStock}">
                                                                <td>
                                                                    <div style={{fontSize:"14px"}}>{DetItem.NombreProducto}-{DetItem.NombrePresentacion}</div>
                                                                    <div className="row form-group col-12">
                                                                        <div className="">
                                                                            <input type="number" 
                                                                                style={{ backgroundColor: '#BBBBBB'}}
                                                                                step="any"
                                                                                min="1"
                                                                                max="999999.999999"
                                                                                name="Cantidad"
                                                                                className="inputCantidadDet col-4"
                                                                                value={DetItem.Cantidad}
                                                                                onChange={(e)=>this.InputCantidadDetalleChange(e,DetItem)}
                                                                                onFocus={()=>{
                                                                                    this.setActiveInput(DetItem,"Cantidad");
                                                                                }}//cuando esta focus
                                                                                
                                                                            />
                                                                            <input type="number" 
                                                                                style={{ backgroundColor: '#2E60FA', color:'white'}}
                                                                                step="any"
                                                                                min="0"
                                                                                max="999999.999999"
                                                                                value={DetItem.Monto}
                                                                                onChange={(e)=>this.InputMontoChange(e,DetItem)}
                                                                                name="Monto"
                                                                                className="inputMontoDet col-7"
                                                                                onFocus={()=>this.setActiveInput(DetItem,"Monto")}
                                                                            />
                                                                        </div>
                                                                        <div className="collapse" id="collapseExample">
                                                                            <button type="button" className="btn btn-success mr-2" title="Sumar"
                                                                                onClick={()=>this.AgregarCantidadDet(DetItem)}>
                                                                                <i className="fa fa-plus" title="Sumar"></i>
                                                                            </button>
                                                                            <button type="button" className="btn btn-danger mr-2" title="Restar"
                                                                                onClick={()=>this.RestarCantidadDet(DetItem)}>
                                                                                <i className="fa fa-minus" title="Restar"></i>
                                                                            </button>
                                                                            <button type="button" className="btn btn-secondary" title="Remover"
                                                                                onClick={()=>this.RemoveProductoInList(DetItem)}>
                                                                                <i className="fa fa-trash-alt" title="Remover"></i>
                                                                            </button>
                                                                        </div>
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
                                <div className="col-3">
                                    <Keyboard
                                        keyboardRef={r => (this.keyboard = r)}
                                        layout={{
                                            'default': [
                                                "1 2 3", "4 5 6", "7 8 9", "{bksp} 0 ."
                                            ]
                                        }}
                                        display={{
                                            '{bksp}': `x`,
                                        }}
                                        inputName={this.state.inputName}
                                        onChangeAll={inputObj => this.onChangeAll(inputObj)}
                                        //onKeyPress={button => this.onKeyPress(button)}
                                        
                                    />
                                    <div className="mt-3">
                                        <h2>Total: {this.state.totalMonto}</h2>
                                    </div>
                                </div>
                                <div className="col-5">
                                    <div className="row form-group">
                                        <input type="text" placeholder="Buscar" className="PreVBuscarProducto mr-2" value={this.state.buscar}
                                            onChange={this.handleChange} autoFocus/>
                                        <select className="filtroTipoStock"
                                            value={this.state.filtroTipoStock} onChange={this.TipoStockChange}>
                                            <option value="1">Con Comprobante</option>
                                            <option value="2">Sin Comprobante</option>
                                        </select>
                                    </div>
                                    <div className="row form-group">
                                        <div id="tableProdPreventa">
                                            <table className="table table-hover">
                                                <tbody>
                                                    {
                                                        filtrarProductos.map(producto=>{
                                                            return(
                                                                <tr key="{producto.IdStock}">
                                                                    {/* <td onClick={()=>this.AddProductoInList(producto)} bgcolor="#BBBBBB">{producto.Codigo}</td> */}
                                                                    <td onClick={()=>this.AddProductoInList(producto)} style={{fontSize:"14px"}}>{producto.NombreProducto} - {producto.NombrePresentacion}</td>
                                                                    <td onClick={()=>this.AddProductoInList(producto)} bgcolor="#2E60FA">
                                                                        
                                                                        <div style={{ color: 'white',textAlign:"end"}}/*style={{backgroundColor: "#2E60FA"}}*/>
                                                                            {producto.Precio}
                                                                        </div>
                                                                        {/* <div style={{ color: 'white'}}>
                                                                            Stock: {producto.Stock}
                                                                        </div> */}
                                                                    </td>
                                                                    <td onClick={()=>this.AddProductoInList(producto)} bgcolor="#BBBBBB">
                                                                        <div style={{ textAlign:"end" }}>
                                                                            {producto.Stock}
                                                                        </div>
                                                                    </td>
                                                                    {/* <td>
                                                                        <button type="button" className="btn btn-primary" title="Agregar"
                                                                            onClick={()=>this.AddProductoInList(producto)}>
                                                                            <i className="fa fa-shopping-cart" title="Agregar"></i>
                                                                        </button>
                                                                    </td> */}
                                                                </tr>
                                                            )
                                                        })
                                                    }
                                                </tbody>
                                            </table>
                                        </div>
                                    </div> 
                                    <button className="btn btn-primary btn-lg"
                                        onClick={()=>this.PagarPreVenta()}>
                                        Pagar
                                    </button>
                                </div>
                            </div>
                            
                            {<ModalCliente  isOpen={this.state.modalClienteIsOpen} onClose={this.handleCloseModal}
                                title="NUEVO CLIENTE" >
                                <ClienteNuevo onClose={this.handleCloseModal} /*listaClientes={this.listaClientes}*//>
                            </ModalCliente>}
                        </div>
                    </div>   
                    </div>
                 
                </React.Fragment>
            )
        }
    }

}
//export default PreVentaAdd
export default connect(mapStateToProps)(PreVentaAdd)