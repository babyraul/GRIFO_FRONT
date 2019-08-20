import React from 'react';
import './styles/tabla.css';

import {Link} from 'react-router-dom';
import PageLoading from './PageLoading.js';
import { thisExpression } from '@babel/types';

class EmpresasConfig extends React.Component{

    constructor(){
        super()
        this.state={
            IdEmpresa: '',
            detalleConfiguraciones: {
                detalleConfiguraciones:[]
            },

            clasificaciones: {
                clasificaciones:[]
            },

            clasificacion:1,
            configFiltrada:[],
            loading: true,
            error:null
        }
        this.obtenerDetalleConfiguraciones=this.obtenerDetalleConfiguraciones.bind(this)
        this.obtenerClasificaciones=this.obtenerClasificaciones.bind(this)
        this.ClasificacionChange=this.ClasificacionChange.bind(this)
        this.filtroConfiguracionPorClasificacion = this.filtroConfiguracionPorClasificacion.bind(this)
        this.handleChangeCheckBox = this.handleChangeCheckBox.bind(this)
    }

    componentDidMount(){
        const IdEmpresa = this.props.match.params.id;
        this.obtenerDetalleConfiguraciones(IdEmpresa)
        this.obtenerClasificaciones()
        
        //this.intervalo = setInterval(this.obtenerConfiguraciones,5000);
    } 

    componentWillUnmount(){
        //clearInterval(this.intervalo);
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
        }catch(error){
            this.setState({loading: false, error: error})
        }
        
    }

    obtenerDetalleConfiguraciones = async (IdEmpresa) =>{
        this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/detalleConfiguraciones/detConfig/${IdEmpresa}`);
            const data = await response.json();
            this.setState({
                loading: false,
                detalleConfiguraciones: data,
                clasificacion: 1
            })
            this.filtroConfiguracionPorClasificacion(1)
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

    handleChangeCheckBox = (e)=>{
        this.setState({
            [e.target.name]: e.target.checked
        });
        console.log(e.target.checked)
        console.log(e.target.name)
    }


    filtroConfiguracionPorClasificacion = (IdClasificacion) => {
        this.state.configFiltrada = this.state.detalleConfiguraciones.detalleConfiguraciones.filter((conf) => {
            return conf.IdClasificacionConfiguracion == IdClasificacion
        })
    }

    render = () => {
        if(this.state.loading === true && this.state.detalleConfiguraciones=== undefined){
            return <PageLoading/>;
        }


        if(this.state.detalleConfiguraciones.detalleConfiguraciones.length === 0){
            return (
                <div>
                    <h4>No se encontraron registros...</h4>
                    <Link className="btn btn-primary" to= "/empresas/add">Crear Nuevo Empresa</Link>
                </div>
            );
        }else{
                        
            if(this.state.detalleConfiguraciones.error){
                return `Error: ${this.state.error.message}`;
            }

            return(
                <div className="p-5" >
                    <div  className="row justify-content-md-center">
                        <div className="col s8" >
                            <form>
                                {/* <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
                                    {
                                        this.state.clasificaciones.clasificaciones.map((obj) => {
                                            return <a className="nav-link" id={"pills-"+obj.Nombre+"-tab"} data-toggle="pill" href={"#pills-"+obj.Nombre} role="tab" aria-controls={"pills-"+obj.Nombre} >{obj.Nombre}</a> 
                                        })      
                                    }
                                </ul> */}
                                <label>Clasificación</label>
                                <select onChange={this.ClasificacionChange} className="btn btn-outline-dark dropdown-toggle m-3" aria-haspopup="true" aria-expanded="false">
                                    {
                                        this.state.clasificaciones.clasificaciones.map((obj) => {
                                            return <option key={obj.IdClasificacionConfiguracion} value={obj.IdClasificacionConfiguracion} onChange={this.ConfigChange} >{obj.Nombre}</option> 
                                        })      
                                    }
                                </select>


                                {/* {
                                    this.state.clasificaciones.clasificaciones.map((obj) => {
                                            return <div className="tab-content" id="pills-tabContent">
                                                        <div className="tab-pane fade" id={"pills-"+obj.Nombre} role="tabpanel" aria-labelledby={"pills-"+obj.Nombre+"-tab"}>
                                                        (
                                                            <tr key={obj.IdConfiguracion}>
                                                                <td>{obj.Configuracion}</td>
                                                                <td align="center"><input type="checkbox" name={obj.Configuracion}></input></td>
                                                            </tr>
                                                        )
                                                        </div>
                                                    </div>
                                        
                                        })}  */}
                                
                            <div >
                                <table className="">
                                    <thead className="text-center bg-dark text-white">
                                        <tr>
                                            <th scope="col">Configuracion</th>
                                            <th scope="col" align="center">Estado</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            this.state.configFiltrada.map((obj)=>{
                                                return(
                                                    <tr key={obj.IdConfiguracion}>
                                                        <td>{obj.Configuracion}</td>
                                                        <td align="center"><input type="checkbox" cheked={obj.Estado} onChange={this.handleChangeCheckBox} name={obj.Configuracion}/></td>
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