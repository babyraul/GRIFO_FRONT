import React from 'react';
import Moment from 'react-moment';
import './styles/tabla.css';

import {Link} from 'react-router-dom';
import PageLoading from './PageLoading.js';



class Empresas extends React.Component{

    constructor(){
        super()
        this.state={
            Query:'',
            ID:'',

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
    }

    onInputChange(query){
        this.setState({Query: query}); //Hacer filtro del profe richard
        this.getEmpresaPorQuery(query);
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
    }*/

    getEmpresaPorQuery(query){
        fetch(`/api/empresas/${query}`).then(res=>res.json())
        .then(data=>{
            this.setState({empresas: data})
            console.log(this.state.Query)
        })
    }

    DarBajaEmpresa(IdEmpresa,RazonSocial){
        console.log(IdEmpresa);
        if (window.confirm(`¿Dar de Baja a: ${RazonSocial}?`)) {
            fetch(`/api/empresas/BajaEmpresa/${IdEmpresa}`)
            window.location.href="/empresas"
        } 
    }

    DarAltaEmpresa(IdEmpresa,RazonSocial){
        if (window.confirm(`¿Activar a: ${RazonSocial}?`)) {
            fetch(`/api/empresas/AltaEmpresa/${IdEmpresa}`)
            window.location.href="/empresas"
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

    handleChange(e){
        const {name,value}=e.target
        this.setState({
            [name]:value
        })
        fetch(`/api/empresas/${value}`).then(res=>res.json())
        .then(data=>{
            
            this.setState({empresas: data})
            console.log(this.state.empresas)
        })
    }


    render(){
        if(this.state.loading === true){
            return <PageLoading/>;
        }

        if(this.state.data.empresas === 0){
            return (
                <div>
                    <h4>No se encontraron registros...</h4>
                    <Link className="btn btn-primary" to= "/empresas/add">Crear Nueva Empresa</Link>
                </div>
            );
        }
        if(this.state.data.error){
            return `Error: ${this.state.error.message}`;
        }

        return(
            <div className="container" >
                <div  className="row">
                    <div className="col s8" >
                        <form>
                            <input id="buscar" type="text" placeholder="Buscar" value={this.state.Query}
                                    onChange={event => this.onInputChange(event.target.value)}/>
                            <Link className="btn btn-primary" to= "/empresas/add">Nuevo</Link>
                        </form>
                        <br></br>
                        <div id="table">
                        <table className="table table-hover">
                            <thead>
                                <tr>
                                    <th scope="col">Ruc</th>
                                    <th scope="col">Razón Social</th>
                                    <th scope="col">Dirección</th>
                                    <th scope="col">Teléfono</th>
                                    <th scope="col">Ubigeo</th>
                                    <th scope="col">Nombre Comercial</th>
                                    <th scope="col">Logo</th>
                                    <th scope="col">Página Web</th>
                                    <th scope="col">Correo Electrónico</th>
                                    <th scope="col">Correo Electrónico Dos</th>
                                    <th scope="col">Correo Electrónico Tres</th>
                                    <th scope="col">Sector</th>
                                    <th scope="col">Fecha de Constitución</th>
                                    <th scope="col">Representante Legal</th>
                                    <th scope="col">Estado</th>
                                    <th scope="col">Acción</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    this.state.data.empresas.map(obtenerEmpresas=>{
                                        return(
                                            <tr key={obtenerEmpresas.ID}>
                                                <td>{obtenerEmpresas.Ruc}</td>
                                                <td>{obtenerEmpresas.RazonSocial}</td>
                                                <td>{obtenerEmpresas.Direccion}</td>
                                                <td>{obtenerEmpresas.Telefono}</td>
                                                <td>{obtenerEmpresas.Ubigeo}</td>
                                                <td>{obtenerEmpresas.NombreComercial}</td>
                                                <td>{obtenerEmpresas.Logo}</td>
                                                <td>{obtenerEmpresas.PaginaWeb}</td>
                                                <td>{obtenerEmpresas.CorreoElectronico}</td>
                                                <td>{obtenerEmpresas.CorreoElectronicoDos}</td>
                                                <td>{obtenerEmpresas.CorreoElectronicoTres}</td>
                                                <td>{obtenerEmpresas.Sector}</td>
                                                <td><Moment format="DD/MM/YYYY">{obtenerEmpresas.FechaDeConstitucion}</Moment></td>
                                                <td>{obtenerEmpresas.RepresentanteLegal}</td>
                                                <td>{obtenerEmpresas.Estado}</td>
                                                <td>
                                                    <Link className="btn btn-primary" to= {"/empresas/edit/"+obtenerEmpresas.ID}>Editar</Link>
                                                    <br></br>
                                                    {this.EstadoEmpresa(obtenerEmpresas.Estado,
                                                        obtenerEmpresas.ID, obtenerEmpresas.RazonSocial)}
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
        )
    }

}

export default Empresas;