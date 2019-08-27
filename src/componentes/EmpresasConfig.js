import React from 'react';
import './styles/tabla.css';

import {Link} from 'react-router-dom';
import PageLoading from './PageLoading.js';
import ReactTable from "react-table";
import "react-table/react-table.css";

class EmpresasConfig extends React.Component{

    constructor(){
        super()
        this.state={
            IdEmpresa: '',
            
            selected: {},
            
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
        this.toggleRow = this.toggleRow.bind(this);

        this.obtenerDetalleConfiguraciones=this.obtenerDetalleConfiguraciones.bind(this)
        this.obtenerClasificaciones=this.obtenerClasificaciones.bind(this)
        this.ClasificacionChange=this.ClasificacionChange.bind(this)
        this.filtroConfiguracionPorClasificacion = this.filtroConfiguracionPorClasificacion.bind(this)
        this.handleChangeCheckBox = this.handleChangeCheckBox.bind(this)
        this.updateDetalleConfigEmpresa = this.updateDetalleConfigEmpresa.bind(this)
        
    }

    componentDidMount(){
        this.setState({
            IdEmpresa: this.props.match.params.id
        })
        
        this.obtenerDetalleConfiguraciones(this.props.match.params.id)
        this.obtenerClasificaciones()
        
    } 
    componentWillUnmount(){
        clearInterval(this.intervalo);
    }


toggleRow(firstName) {
		const newSelected = Object.assign({}, this.state.selected);
		newSelected[firstName] = !this.state.selected[firstName];
		this.setState({
			selected: newSelected
		});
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
            console.log(data)
            this.setState({
                loading: false,
                detalleConfiguraciones: data
            })
            this.filtroConfiguracionPorClasificacion(this.state.clasificacion)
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
        console.log("checkbox Change",e.target.name)
        console.log("checkbox Change",e.target.checked)
        this.updateDetalleConfigEmpresa(e.target.value, e.target.checked)
    }

    handleChangeCheckBoxDos = (e)=>{
        this.setState({
            [e.target.name]: e.target.checked
        });
        console.log("Dos",e.target.name)
        console.log("Dos",e.target.checked)
        this.updateDetalleConfigEmpresa(e.target.value, e.target.checked)
    }

    updateDetalleConfigEmpresa = async(IdDetalleConfigEmpresa, Estado) => {
        console.log("updateEmpresa Change",IdDetalleConfigEmpresa) //Actualizar con el fetch
        console.log("updateEmpresa Change",Estado)
        await fetch(`/api/detalleConfiguraciones/detConfig/edit/${IdDetalleConfigEmpresa}`,{
            method:'PUT',
            body: JSON.stringify({
              Estado:Estado
            }),
            headers: {
              'Accept': 'application/json',
              'Content-Type': 'application/json'
            }
            
        })
        .then(res => res.json())
        .then(data => this.obtenerDetalleConfiguraciones(this.state.IdEmpresa))
        .catch(err => console.log(err))
        //volver a mostrar la informacion
        //this.obtenerDetalleConfiguraciones(this.state.IdEmpresa)
    }


    filtroConfiguracionPorClasificacion = (IdClasificacion) => {
        this.state.configFiltrada = this.state.detalleConfiguraciones.detalleConfiguraciones.filter((conf) => {
            return conf.IdClasificacionConfiguracion == IdClasificacion
        })
    }

render = () => {
        if(this.state.loading === true && this.state.detalleConfiguraciones === undefined){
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
            // const columns = [
            //                             {
            //                                 id: "checkbox",
            //                                 accessor: "Estado",
            //                                 Cell: ({original}) => {
            //                                     return (
            //                                         <input
            //                                             type="checkbox"
            //                                             name={original.Configuracion}
            //                                             value={original.IdDetalleConfiguracionEmpresa}
            //                                             defaultChecked={original.Estado}
            //                                             onChange={this.handleChangeCheckBox}
            //                                         />
            //                                     );
            //                                 },
            //                                 width: 45
            //                             },
            //                             {
            //                                 Header: "Configuracion",
            //                                 accessor: "Configuracion",
            //                                 width: 350,
            //                                 maxWidth: 350,
            //                                 minwidht:350
            //                             },
            //                             {
            //                                 Header: "Check",
            //                                 accessor: "IdCliente",
            //                                 headerClassName:'card-header bg-dark text-white',
            //                                 width:150,
            //                                 Cell: (f) => {
            //                                     return (
            //                                         <div align="center">
            //                                             <input type="checkbox" />
            //                                         </div>
            //                                     );
            //                                 },
            //                             },
            //                 ]
            return(
                <div className="p-5" >
                    <div  className="row justify-content-md-center">
                        <div className="col s8" >
                            <form>
                                <label>Clasificación</label>
                                <select onChange={this.ClasificacionChange} className="btn btn-outline-dark dropdown-toggle m-3" aria-haspopup="true" aria-expanded="false">
                                    {
                                        this.state.clasificaciones.clasificaciones.map((obj) => {
                                            return <option key={obj.IdClasificacionConfiguracion} value={obj.IdClasificacionConfiguracion} onChange={this.ClasificacionChange} >{obj.Nombre}</option> 
                                        })      
                                    }
                                </select>
                                
                            <div >
                            {/* ReactTable */}

                            
                            {/* <ReactTable
                                columns={columns}
                                data={this.state.configFiltrada}
                                defaultPageSize={10}
                                
                            >

                            </ReactTable> */}
                            {/* Fin ReactTable */}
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
                                                    <tr key={obj.IdDetalleConfiguracionEmpresa}>
                                                         <td>{obj.Configuracion}</td>
                                                        <td align="center"><input type="checkbox" defaultChecked={obj.Estado} onChange={this.handleChangeCheckBox} name={obj.Configuracion} value={obj.IdDetalleConfiguracionEmpresa}/></td>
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