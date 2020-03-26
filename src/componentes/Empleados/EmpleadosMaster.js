import React from 'react';
import '../styles/Empleados.css';
import PageLoading from "../PageLoading.js";
import EmpleadosList from './EmpleadosList'
import { BotonAdd } from '../Plantillas/Botones';

class EmpleadosMaster extends React.Component{
    constructor(){
        super()
        this.state={ 
            buscarEstado:'activo',         
            buscar:"",
            data:{
                empleados:[]
            },
            buscarEmpresa: "",
            dataEmpresas: [],
            loading:true,
            error:null
        }
        this.getEmpleados=this.getEmpleados.bind(this)
        this.handleChange=this.handleChange.bind(this)
        this.EstadoChange=this.EstadoChange.bind(this)
    }

    componentDidMount(){
        this.getEmpleados();
        this.getEmpresas();
        this.intervalo=setInterval(this.getEmpleados,3000)
    }

    componentWillUnmount(){
        clearInterval(this.intervalo)
    }

    getEmpleados = async () =>{
        this.setState({loading:true, error:null})
        try {
            const response = await fetch('/api/empleados/master');
            const data = await response.json();
            this.setState({
                loading: false,
                data: data
            })
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    getEmpresas = async () => {
        this.setState({ loading: true, error: null });
        try {
          const response = await fetch("/api/empresas");
          const data = await response.json();
          const empresas = data.empresas.filter(act => {
            return act.Estado == "Activo";
          });
    
          this.setState({
            loading: false,
            dataEmpresas: empresas
          });
        } catch (error) {
          this.setState({ loading: false, error: error });
        }
    };

    handleChange(e){        
        this.setState({
            buscar: e.target.value
        });
    }

    EstadoChange(estado){
        //console.log(estado, this.state.buscarEstado)
        this.setState({
            buscarEstado: estado      
        });
    }

    EmpresaChange = e => {
        this.setState({ buscarEmpresa: e.target.value });
    }

    getBotonTipoEstado = (estado,texto) => {
        /********LOS BOTONES DE BOLETA Y FACTURA SE MUESTRAN NORMAL**** */
        return(
            <React.Fragment>
                <button
                    type="button"
                    className={
                    this.state.buscarEstado == estado.toLowerCase()
                    ? "empleado__tipo--estado--item--active"
                    : "empleado__tipo--estado--item"
                    }
                    value={this.state.buscarEstado}
                    onClick={()=>this.EstadoChange(estado.toLowerCase())}
                >
                {texto}
                </button>
            </React.Fragment>
        )
    }

    render(){

        if (this.state.data.empleados.length===0) {
            return(
                <React.Fragment>
                    <div className="p-5">
                        <label className="buscadorEmpresa">Buscar Empleados por Empresa</label>
                        <div className="buscadorEmpresa ">
                            <BotonAdd 
                                to="/empleados/addMaster/" 
                                title="Nuevo Empleado"
                                className="mr-2"
                            />
                            <select
                                required
                                className="dropdown-toggle input__linea mb-2"
                                aria-haspopup="true"
                                name="empresa"
                                value={this.state.buscarEmpresa}
                                onChange={this.EmpresaChange}
                            >
                                <option>Seleccionar Empresa</option>
                                {this.state.dataEmpresas.map(empresa => {
                                return (
                                    <option
                                    key={empresa.RazonSocial}
                                    value={empresa.RazonSocial}
                                    >
                                    {empresa.RazonSocial}
                                    </option>
                                );
                                })}
                            </select>
                        </div>   
                        <div className="empleados__container_data">
                            <div className="form-group">
                                
                                <div className="preventa__tipo--comprobante">
                                    
                                    {/* *******TIPOS DE COMPROBANTES DE PAGO********* */}
                                        { this.getBotonTipoEstado("activo","Activos") }
                                        { this.getBotonTipoEstado("inactivo","Inactivos") }
                                        { this.getBotonTipoEstado("suspendido","Suspendidos") }
                                    {/* ********************************************* */}
                                </div>
                                
                            </div> 
                        </div>
                            
                        <div>
                            <PageLoading />
                        </div>
                    </div>
                </React.Fragment>
            )
        }else{
            const filtrarEmpleados = this.state.data.empleados.filter((empleados) => {
                return empleados.Nombres.concat(empleados.Apellidos)
                .toLowerCase().includes(this.state.buscar.toLowerCase()) && 
                empleados.Estado===this.state.buscarEstado 
                && empleados.RazonSocial === this.state.buscarEmpresa
            })
            
            if(this.state.data.error){
                return `Error: ${this.state.error.message}`;
            }

            //no hay coincidencias con la busqueda
            if (filtrarEmpleados.length === 0) {
                return(
                    <React.Fragment>
                        <div className="p-5">
                        <label className="buscadorEmpresa">Buscar Empleados por Empresa</label>
                        <div className="buscadorEmpresa ">
                            <BotonAdd 
                                to="/empleados/addMaster/" 
                                title="Nuevo Empleado"
                                className="mr-2"
                            />
                            <select
                                required
                                className="dropdown-toggle input__linea mb-2"
                                aria-haspopup="true"
                                name="empresa"
                                value={this.state.buscarEmpresa}
                                onChange={this.EmpresaChange}
                            >
                                <option>Seleccionar Empresa</option>
                                {this.state.dataEmpresas.map(empresa => {
                                return (
                                    <option
                                    key={empresa.RazonSocial}
                                    value={empresa.RazonSocial}
                                    >
                                    {empresa.RazonSocial}
                                    </option>
                                );
                                })}
                            </select>
                        </div>   
                        <div className="empleados__container_data">
                            <div className="form-group">
                                
                                <div className="preventa__tipo--comprobante">
                                    
                                    {/* *******TIPOS DE COMPROBANTES DE PAGO********* */}
                                        { this.getBotonTipoEstado("activo","Activos") }
                                        { this.getBotonTipoEstado("inactivo","Inactivos") }
                                        { this.getBotonTipoEstado("suspendido","Suspendidos") }
                                    {/* ********************************************* */}
                                </div>
                                
                            </div> 
                        </div>
                            <div className="p-5">
                                <h3>No hay Resultados</h3>
                            </div>
                        </div>
                    </React.Fragment>
                )
            }
            return(
            <React.Fragment>
                <div className="p-5">
                    <label className="buscadorEmpresa">Buscar Empleados por Empresa</label>
                    <div className="buscadorEmpresa ">
                        <BotonAdd 
                            to="/empleados/addMaster/" 
                            title="Nuevo Empleado"
                            className="mr-2"
                        />
                        <select
                            required
                            className="dropdown-toggle input__linea mb-2"
                            aria-haspopup="true"
                            name="empresa"
                            value={this.state.buscarEmpresa}
                            onChange={this.EmpresaChange}
                        >
                            <option>Seleccionar Empresa</option>
                            {this.state.dataEmpresas.map(empresa => {
                            return (
                                <option
                                key={empresa.RazonSocial}
                                value={empresa.RazonSocial}
                                >
                                {empresa.RazonSocial}
                                </option>
                            );
                            })}
                        </select>
                    </div>   
                    <div className="empleados__container_data">
                        <div className="form-group">
                            
                            <div className="preventa__tipo--comprobante">
                                
                                {/* *******TIPOS DE COMPROBANTES DE PAGO********* */}
                                    { this.getBotonTipoEstado("activo","Activos") }
                                    { this.getBotonTipoEstado("inactivo","Inactivos") }
                                    { this.getBotonTipoEstado("suspendido","Suspendidos") }
                                {/* ********************************************* */}
                            </div>
                            
                        </div> 
                    </div> 

                    <div className="p-5">
                        {/* ******************************
                        *****TABLA LISTA DE EMPLEADOS*****
                        **********************************/}
                        <EmpleadosList
                            filtrarEmpleados={filtrarEmpleados}
                            link="/empleados/editMaster/"
                        />
                    </div>
                </div>
            </React.Fragment>
            )
        }
    }
}

export default EmpleadosMaster;