import React from 'react';
import './styles/tabla.css';

import {Link} from 'react-router-dom';
import PageLoading from './PageLoading.js';
import { thisExpression } from '@babel/types';

class EmpresasConfig extends React.Component{

    constructor(){
        super()
        this.state={
            
            configuraciones: {
                configuraciones:[]
            },

            clasificaciones: {
                clasificaciones:[]
            },

            clasificacion:'',
            configFiltrada:[],
            loading: true,
            error:null
        }
        this.obtenerConfiguraciones=this.obtenerConfiguraciones.bind(this)
        this.obtenerClasificaciones=this.obtenerClasificaciones.bind(this)
        this.ClasificacionChange=this.ClasificacionChange.bind(this)
        this.filtroConfiguracionPorClasificacion = this.filtroConfiguracionPorClasificacion.bind(this)
    }

    componentDidMount(){
        this.obtenerClasificaciones()
        this.obtenerConfiguraciones()
        //this.intervalo = setInterval(this.obtenerConfiguraciones,5000);
    } 

    componentWillUnmount(){
        //clearInterval(this.intervalo);
    }

    obtenerConfiguraciones = async () =>{
        this.setState({loading:true, error:null})
        try {
            const response = await fetch('/api/configuraciones/config');
            const data = await response.json();
            this.setState({
                loading: false,
                configuraciones: data,
                configFiltrada: data.configuraciones
            })
            console.log(data)
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    obtenerClasificaciones = async () =>{
        this.setState({loading:true, error:null})
        try {
            const response = await fetch('/api/clasificaciones/clasif');
            const data = await response.json();
            this.setState({
                loading: false,
                clasificaciones: data
                
            })
            console.log(data)
        }catch(error){
            this.setState({loading: false, error: error})
        }
        
    }

    ClasificacionChange = (e) => {
        this.setState({
            clasificacion: e.target.value
        });
        this.filtroConfiguracionPorClasificacion(e.target.value);
    }

    filtroConfiguracionPorClasificacion = (IdClasificacion) => {
        this.state.configFiltrada = this.state.configuraciones.configuraciones.filter((conf) => {
            return conf.IdClasificacionConfiguracion == IdClasificacion
        })
    }

    render = () => {
        if(this.state.loading === true && this.state.configuraciones=== undefined){
            return <PageLoading/>;
        }


        if(this.state.configuraciones.configuraciones.length === 0){
            return (
                <div>
                    <h4>No se encontraron registros...</h4>
                    <Link className="btn btn-primary" to= "/empresas/add">Crear Nuevo Empresa</Link>
                </div>
            );
        }else{
                        
            if(this.state.configuraciones.error){
                return `Error: ${this.state.error.message}`;
            }

            return(
                <div className="p-5" >
                    <div  className="row justify-content-md-center">
                        <div className="col s8" >
                            <form>
                                
                                <label className="m-3"> Clasificación: </label>
                                <select onChange={this.ClasificacionChange} className="btn btn-outline-dark dropdown-toggle m-3" aria-haspopup="true" aria-expanded="false">
                                    {
                                        this.state.clasificaciones.clasificaciones.map((obj) => {
                                            return <option key={obj.IdClasificacionConfiguracion} value={obj.IdClasificacionConfiguracion}>{obj.Nombre}</option> 
                                        })      
                                    }
                                </select>
                                
                            <div >
                                <table className="">
                                    <thead className="text-center bg-dark text-white">
                                        <tr>
                                            <th scope="col">Configuracion</th>
                                            <th scope="col">Estado</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            this.state.configFiltrada.map((obj)=>{
                                                return(
                                                    <tr key={obj.IdConfiguracion}>
                                                        <td>{obj.Configuracion}</td>
                                                        <td>{obj.Estado}</td>
                                                    </tr>
                                                )
                                            })
                                        }
                                    </tbody>
                                </table>
                            </div>
                            </form>
                        </div>
                    </div>
                </div>
            )
        }
    }
}

export default EmpresasConfig;