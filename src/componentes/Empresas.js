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
        //const {value}=e.target
        this.setState({
            //[name]:value,
            Activo: e.target.value
        });
        // fetch(`/api/empresas/${value}`).then(res=>res.json())
        // .then(data=>{
            
        //     this.setState({empresas: data})
        //     console.log(this.state.empresas)
        // })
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
                return empresa.Ruc.concat(empresa.RazonSocial).concat(empresa.NombreComercial).concat(empresa.Estado).toLowerCase().includes(this.state.buscar.toLowerCase()) && empresa.Estado === this.state.Activo
            })
            
            if(this.state.data.error){
                return `Error: ${this.state.error.message}`;
            }

            return(
                <div className="container " >
                    <div  className="row justify-content-md-center">
                        <div className="col s8" >
                            <form>
                                <input id="buscar" type="text" placeholder="Buscar" value={this.state.buscar}
                                        onChange={this.handleChange}/>
                                <select onChange={this.EstadoChange} className="btn btn-outline-dark dropdown-toggle m-3" aria-haspopup="true" aria-expanded="false">
                                    <option value="Activo">Activo</option>
                                    <option value="Inactivo">Inactivo</option>
                                </select>
                                <Link className="btn btn-primary" to= "/empresas/add">Nuevo</Link>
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
                                        <th scope="col">Teléfono Dos</th>
                                        <th scope="col">Teléfono Tres</th>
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
                                        <th scope="col">Firma</th>
                                        <th scope="col">Agente Retenedor</th>
                                        <th scope="col">Agente Perceptor</th>
                                        <th scope="col">Tipo Plan Sunat</th>
                                        <th scope="col">Estado</th>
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
                                                    <td>{obj.TelefonoDos}</td>
                                                    <td>{obj.TelefonoTres}</td>
                                                    <td>{obj.Ubigeo}</td>
                                                    <td>{obj.NombreComercial}</td>
                                                    <td>{obj.Logo}</td>
                                                    <td>{obj.PaginaWeb}</td>
                                                    <td>{obj.CorreoElectronico}</td>
                                                    <td>{obj.CorreoElectronicoDos}</td>
                                                    <td>{obj.CorreoElectronicoTres}</td>
                                                    <td>{obj.Sector}</td>
                                                    <td><Moment format="DD/MM/YYYY">{obj.FechaDeConstitucion}</Moment></td>
                                                    <td>{obj.RepresentanteLegal}</td>
                                                    <td>{obj.Firma}</td>
                                                    <td>{obj.Retenedor}</td>
                                                    <td>{obj.Percepcion}</td>
                                                    <td>{obj.Plan}</td>
                                                    <td>{obj.Estado}</td>
                                                    <td>
                                                        <a href={"/empresas/edit/"+obj.ID}> 
                                                        editar
                                                        </a>
                                                        <br></br>
                                                        {this.EstadoEmpresa(obj.Estado,
                                                            obj.ID, obj.RazonSocial)}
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

}

export default Empresas;