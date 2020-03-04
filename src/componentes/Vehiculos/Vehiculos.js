import React from 'react';

import LinkButton from "../../componentes/LinkButton";
import {Link} from 'react-router-dom';
import PageLoading from '../PageLoading.js';
import VehiculosDeEmpresaList from './VehiculosDeEmpresaList';
import { BotonGuardarLetras,BotonAdd, BotonCancelar } from "../Plantillas/Botones";

class Vehiculos extends React.Component{

    constructor(){
        super()
        this.state={
            Estado:'activo',
            checkEstado:true,
            dataVehiculos: {
                Vehiculos:[]
            },
            return: "/vehiculos/edit/",
            loading: true,
            error:null,
        }

    }

    componentDidMount(){
        this.obtenerVehiculos()
        this.intervalo=setInterval(this.obtenerVehiculos,1500)
    } 

    
    componentWillUnmount(){
        clearInterval(this.intervalo)
    }

    obtenerVehiculos = async () =>{
        this.setState({loading:true, error:null})
        try {
            const response = await fetch('/api/vehiculos/');
            const data = await response.json();
            this.setState({
                loading: false,
                dataVehiculos: data
            })
            // console.log(data)
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }
    EstadoChange = (e) => {
        if(this.state.Estado == 'activo'){
            this.setState({
                Estado: 'inactivo',
                checkEstado: false
            });
        } else if (this.state.Estado == 'inactivo'){
            this.setState({
                Estado: 'activo',
                checkEstado: true
            });
        }
    }
    

    render(){
        // if(this.state.loading === true && this.state.dataVehiculos=== undefined){
        //     return <PageLoading/>;
        // }


        // if(this.state.dataVehiculos.Vehiculos.length == 0){
        //     return (
        //         <div>
        //             <h4>No se encontraron registros...</h4>
        //             <Link className="btn btn-primary" to= "/vehiculos/add">Crear Nuevo Vehiculo</Link>
        //         </div>
        //     );
        // }else{
            const vehiculosFiltrados = this.state.dataVehiculos.Vehiculos.filter((vehiculo) => {
                return vehiculo.Estado.includes(this.state.Estado)
            })
            
            if(this.state.dataVehiculos.error){
                return `Error: ${this.state.error.message}`;
            }
            return(
                <React.Fragment>
                    <form className="d-flex justify-content-center">
                        <div className="almacenForm">
                            <div className="almacenDiv">
                                <div className="input__Almacen">
                                {/* <input id="buscar" type="text" placeholder="Buscar" value={this.state.buscar}
                                onChange={this.handleChange}/> */}
                                    <div align ="right" className="mr-4 mb-2">
                                    {/* <label>AQUI FALTA REVISAR DONDE PONER EL ACCESO A ESTA VENTANA (QUE ES LA LISTA POR EMPRESA DEL USUARIO REGISTRADO)</label> */}
                                        <BotonAdd
                                            title="Nuevo Vehiculo" state={this.state} to={`/vehiculos/add`}
                                        />
                                        {/* <LinkButton title="Nuevo Vehiculo" className="btn btn-outline-primary ml-1 mr-1" to= "/vehiculos/add"><i className="ml-1 fa fa-plus-square" ></i></LinkButton> */}
                                        {/* <button title="Guardar PDF" className="btn btn-outline-danger ml-1 mr-1" onClick={this.handleSavePDF}> <i className="fas fa-file-pdf" ></i></button> */}
                                    </div>
                                </div>
                                <div className="almacenDiv">
                                        <b>Activos</b>
                                        <div className="input__Almacen">
                                            <label className="checkbox-toggle">
                                                <div className="toggle">
                                                    <input
                                                    type="checkbox"
                                                    name="Estado"
                                                    className="toggle-state"
                                                    onChange={this.EstadoChange}
                                                    defaultChecked={this.state.Estado}
                                                    />
                                                    <div className="toggle-inner">
                                                    <div className="indicator"/>
                                                    </div>
                                                    <div className="active-bg"/>
                                                </div>
                                            </label>
                                            {/* <select onChange={this.EstadoChange} className="btn btn-outline-dark dropdown-toggle m-5" aria-haspopup="true" aria-expanded="false">
                                                <option value="activo">Activos</option>
                                                <option value="inactivo">Inactivos</option>
                                            </select> */}
                                        </div>
                                </div>
                            </div>
                            <VehiculosDeEmpresaList
                                state = {this.state}
                                vehiculosFiltrados = {vehiculosFiltrados}
                                RemoveVehiculo = {this.RemoveVehiculo}
                            />
                            {/* <div align ="right" >
                                <label>Estado de Vehículos</label>
                                    <select onChange={this.EstadoChange} className="btn btn-outline-dark dropdown-toggle m-5" aria-haspopup="true" aria-expanded="false">
                                        <option value="activo">Activos</option>
                                        <option value="inactivo">Inactivos</option>
                                    </select>
                                    </div> */}
                            </div>
                    </form>
                </React.Fragment>
            )
        }
    // }

}

export default Vehiculos;