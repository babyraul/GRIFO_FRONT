import React from 'react';
import Moment from 'react-moment';
import './styles/tabla.css';

import {Link} from 'react-router-dom';
import PageLoading from './PageLoading.js';



class Empresas extends React.Component{

    constructor(){
        super()
        this.state={
            Activo:'Activo',
            EstRetenedor:"",
            EstPercepcion:"",
            ID:'',
            buscar:"",
            data: {
                empresas:[]
            },
            loading: true,
            error:null
        }
        this.obtenerEmpresas=this.obtenerEmpresas.bind(this)
        this.handleChange=this.handleChange.bind(this)

    }

    componentDidMount(){
        this.obtenerEmpresas()
        this.intervalo = setInterval(this.obtenerEmpresas,5000);
    } 
    componentWillUnmount(){
        clearInterval(this.intervalo);
    }

    obtenerEmpresas = async () =>{
        this.setState({loading:true, error:null})
        try {
            const response = await fetch('/api/empresas');
            const data = await response.json();
            this.setState({
                loading: false,
                data: data
            })
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    /*obtenerEmpresas(){
        fetch('/api/empresas').then(res=>res.json())
        .then(data=>{
            this.setState({empresas: data})
            console.log(this.state.empresas)
        })
    }

    getEmpresaPorQuery = async (query) =>{
        //filtar data con el filter
        this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/empresas/${query}`);
            const data = await response.json();
            this.setState({
                loading: false,
                data: data
            })
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }*/

    /*getEmpresaPorQuery(query){
        fetch(`/api/empresas/${query}`).then(res=>res.json())
        .then(data=>{
            this.setState({empresas: data})
            console.log(this.state.Query)
        })
    }*/

    DarBajaEmpresa(IdEmpresa,RazonSocial){
        console.log(IdEmpresa);
        if (window.confirm(`¿Dar de Baja a: ${RazonSocial}?`)) {
            fetch(`/api/empresas/BajaEmpresa/${IdEmpresa}`)
            this.props.history.push('/empresas');
        } 
    }

    DarAltaEmpresa(IdEmpresa,RazonSocial){
        if (window.confirm(`¿Activar a: ${RazonSocial}?`)) {
            fetch(`/api/empresas/AltaEmpresa/${IdEmpresa}`)
            this.props.history.push('/empresas');
        }
    }

    EstadoEmpresa(Estado,IdEmpresa,RazonSocial){
        if (Estado === 'Activo'){
            return(
                <React.Fragment>
                <button onClick={()=>
                    this.DarBajaEmpresa(IdEmpresa,
                    RazonSocial)}>Baja
                </button>
                </React.Fragment>
            )
        }else{
            return(
                <React.Fragment>
                    <button onClick={()=>
                        this.DarAltaEmpresa(IdEmpresa,
                            RazonSocial)}>Activar
                    </button>
                </React.Fragment>
            )
        }

    }

    handleChange = (e) => {
        //const {value}=e.target
        this.setState({
            //[name]:value,
            buscar: e.target.value
        });
        // fetch(`/api/empresas/${value}`).then(res=>res.json())
        // .then(data=>{
            
        //     this.setState({empresas: data})
        //     console.log(this.state.empresas)
        // })
    }
    EstadoChange = (e) => {
        this.setState({
            Activo: e.target.value
        });
    }
    RetenedorChange = (e) => {
        this.setState({
            EstRetenedor: e.target.value
        });
    }
    PercepcionChange = (e) => {
        this.setState({
            EstPercepcion: e.target.value
        });
    }

    render(){

        if(this.state.loading === true && this.state.data=== undefined){
            return <PageLoading/>;
        }


        if(this.state.data.empresas.length === 0){
            return (
                <div>
                    <h4>No se encontraron registros...</h4>
                    <Link className="btn btn-primary" to= "/empresas/add">Crear Nuevo Empresa</Link>
                </div>
            );
        }else{
            
            const empresasFiltradas = this.state.data.empresas.filter((empresa) => {
                return empresa.Ruc.concat(empresa.RazonSocial).concat(empresa.NombreComercial).includes(this.state.buscar.toLowerCase()) 
                && empresa.Estado.includes(this.state.Activo)
                && empresa.Percepcion.includes(this.state.EstPercepcion)
                && empresa.Retenedor.includes(this.state.EstRetenedor)
            })
            
            if(this.state.data.error){
                return `Error: ${this.state.error.message}`;
            }

            return(
                <div className="p-5" >
                    <div  className="row justify-content-md-center">
                        <div className="col s8" >
                            <form>
                                <input id="buscar" type="text" placeholder="Buscar" value={this.state.buscar}
                                        onChange={this.handleChange}/>
                                <Link className="btn btn-primary m-3" to= "/empresas/add">Nuevo</Link>

                                {/* <label className="m-3"> Retenedor: </label>
                                <select onChange={this.RetenedorChange} className="btn btn-outline-dark dropdown-toggle m-3" aria-haspopup="true" aria-expanded="false">
                                    <option value="" defaultValue>Seleccionar</option>
                                    <option value="Activo">Activo</option>
                                    <option value="Inactivo">Inactivo</option>
                                </select>

                                <label className="m-3"> Percepcion: </label>
                                <select onChange={this.PercepcionChange} className="btn btn-outline-dark dropdown-toggle m-3" aria-haspopup="true" aria-expanded="false">
                                    <option value="" defaultValue>Seleccionar</option>
                                    <option value="Activo">Activo</option>
                                    <option value="Inactivo">Inactivo</option>
                                </select> */}
                                
                                
                                
                            </form>
                            <br></br>
                            <div id="table" >
                            <table className="table table-hover">
                                <thead className="text-center bg-dark text-white">
                                    <tr>
                                        <th scope="col">Ruc</th>
                                        <th scope="col">Razón Social</th>
                                        <th scope="col">Dirección</th>
                                        <th scope="col">Teléfono</th>
                                        <th scope="col">Ubigeo</th>
                                        <th scope="col">Nombre Comercial</th>
                                        <th scope="col">Sector</th>
                                        <th scope="col">Agente Retenedor</th>
                                        <th scope="col">Agente Perceptor</th>
                                        <th scope="col">Tipo Plan Sunat</th>
                                        <th scope="col">Editar</th>
                                        <th scope="col">Acción</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        empresasFiltradas.map((obj)=>{
                                            return(
                                                <tr key={obj.ID}>
                                                    <td>{obj.Ruc}</td>
                                                    <td>{obj.RazonSocial}</td>
                                                    <td>{obj.Direccion}</td>
                                                    <td>{obj.Telefono}</td>
                                                    <td>{obj.Ubigeo}</td>
                                                    <td>{obj.NombreComercial}</td>
                                                    <td>{obj.Sector}</td>
                                                    <td>{obj.Retenedor}</td>
                                                    <td>{obj.Percepcion}</td>
                                                    <td>{obj.Plan}</td>
                                                    <td>
                                                        <a className="badge badge-light" href={"/empresas/edit/"+obj.ID}> 
                                                        Informacion
                                                        </a><br></br>
                                                        <a className="badge badge-light" href={"/empresas/config/"+obj.ID}> 
                                                        Funcionalidad
                                                        </a><br></br>
                                                        <a className="badge badge-light" href={"/empresas/configFacEl/"+obj.ID}> 
                                                        F. Electronica
                                                        </a>
                                                        <br></br>
                                                    </td>
                                                    <td>{this.EstadoEmpresa(obj.Estado,
                                                            obj.ID, obj.RazonSocial)}</td>
                                                </tr>
                                            )
                                        })
                                    }
                                </tbody>
                            </table>
                            </div>
                            <div align ="right" >
                                <label>Estado de Empresa</label>
                                    <select onChange={this.EstadoChange} className="btn btn-outline-dark dropdown-toggle m-5" aria-haspopup="true" aria-expanded="false">
                                        <option value="Activo">Activos</option>
                                        <option value="Inactivo">Inactivos</option>
                                    </select>
                            </div>
                        </div>
                    </div>
                </div>
            )
        }
    }

}

export default Empresas;