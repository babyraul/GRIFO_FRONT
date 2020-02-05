import React from 'react';

import LinkButton from "../../componentes/LinkButton";
import {Link} from 'react-router-dom';
import PageLoading from '../PageLoading.js';
import TransportistasDeEmpresaList from './TransportistasDeEmpresaList.js';

class Transportistas extends React.Component{

    constructor(){
        super()
        this.state={
            Estado:'activo',
            dataTransportistas: {
                Transportistas:[]
            },
            return: "/transportistas/edit/",
            loading: true,
            error:null,
        }

    }

    componentDidMount(){
        this.obtenerTransportistas()
        this.intervalo=setInterval(this.obtenerTransportistas,1500)
    } 

    
    componentWillUnmount(){
        clearInterval(this.intervalo)
    }

    obtenerTransportistas = async () =>{
        this.setState({loading:true, error:null})
        try {
            const response = await fetch('/api/transportistas/');
            const data = await response.json();
            this.setState({
                loading: false,
                dataTransportistas: data
            })
            // console.log(data)
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }
    EstadoChange = (e) => {
        this.setState({
            Estado: e.target.value
        });
    }

    render(){
        if(this.state.loading === true && this.state.dataTransportistas=== undefined){
            return <PageLoading/>;
        }


        if(this.state.dataTransportistas.Transportistas.length == 0){
            return (
                <div>
                    <h4>No se encontraron registros...</h4>
                    <Link className="btn btn-primary" to= "/transportistas/add">Crear Nuevo Transportistas</Link>
                </div>
            );
        }else{
            const transportistasFiltrados = this.state.dataTransportistas.Transportistas.filter((transportista) => {
                return transportista.Estado.includes(this.state.Estado)
            })
            
            if(this.state.dataTransportistas.error){
                return `Error: ${this.state.error.message}`;
            }
            return(
                <React.Fragment>
                    <div className="container" >
                        <div  className="row justify-content-md-center">
                            <div className="col s8" >
                                <form>
                                    {/* <input id="buscar" type="text" placeholder="Buscar" value={this.state.buscar}
                                    onChange={this.handleChange}/> */}
                                    <div align ="right" className="mr-4 mb-2">
                                    {/* <label>AQUI FALTA REVISAR DONDE PONER EL ACCESO A ESTA VENTANA (QUE ES LA LISTA POR EMPRESA DEL USUARIO REGISTRADO)</label> */}
                                        <LinkButton title="Nuevo Transportista" className="btn btn-outline-primary ml-1 mr-1" to= "/transportistas/add"><i className="ml-1 fa fa-plus-square" ></i></LinkButton>
                                        {/* <button title="Guardar PDF" className="btn btn-outline-danger ml-1 mr-1" onClick={this.handleSavePDF}> <i className="fas fa-file-pdf" ></i></button> */}
                                    </div>
                                </form>
                                <br></br>
                                <TransportistasDeEmpresaList
                                    state = {this.state}
                                    transportistasFiltrados = {transportistasFiltrados}
                                />

                                <div align ="right" >
                                    <label>Estado de Transportistas</label>
                                        <select onChange={this.EstadoChange} className="btn btn-outline-dark dropdown-toggle m-5" aria-haspopup="true" aria-expanded="false">
                                            <option value="activo">Activos</option>
                                            <option value="inactivo">Inactivos</option>
                                        </select>
                                </div>
                            </div>
                        </div>
                    </div>
                </React.Fragment>
            )
        }
    }

}

export default Transportistas;