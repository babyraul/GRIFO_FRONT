import React from 'react';
import {Link} from 'react-router-dom'
import '../styles/Sucursal.css';
class Sucursales extends React.Component{

    constructor(){
        super()
        this.state={ 
            buscarEstado:'Activo',         
            buscar:"",
            buscarEmpresa: "",
            data:{
                sucursales:[]
            },
            loading:true,
            error:null,
            dataEmpresas:{empresas:[]},
        }
        this.getEmpresas = this.getEmpresas.bind(this)
        this.getSucursales=this.getSucursales.bind(this)
        this.handleChange=this.handleChange.bind(this)
        this.EstadoChange=this.EstadoChange.bind(this)
        this.showPrincipal=this.showPrincipal.bind(this)
    }

    componentDidMount(){
        this.getEmpresas();
        this.getSucursales();
        this.intervalo=setInterval(this.getSucursales,3000)
    }

    componentWillUnmount(){
        clearInterval(this.intervalo)
    }

    getEmpresas = async () => {
        this.setState({ loading: true, error: null });
        try {
          const response = await fetch("/api/empresas");
          const data = await response.json();
        //   const empresas=data.empresas.filter(act=>{
        //     return act.Estado=='Activo'
        //   });
          this.setState({
            loading: false,
            dataEmpresas: data
          });
        } catch (error) {
          this.setState({ loading: false, error: error });
        }
        //console.log(this.state.dataEmpresas)
      };
    
    getSucursales = async () =>{
        this.setState({loading:true, error:null})
        try {
            const response = await fetch('/api/sucursales');
            const data = await response.json();
            this.setState({
                loading: false,
                data: data
            })
        }catch(error){
            this.setState({loading: false, error: error})
        }
        //console.log(this.state.data)
    }

    handleChange(e){        
        this.setState({
            buscar: e.target.value
        });
    }

    EstadoChange(e){
        
        this.setState({
            buscarEstado: e.target.value      
        });
    }

    EmpresaChange = e => {
        this.setState({
          buscarEmpresa: e.target.value
        });
        
    };
    
    //para mostrar si es principal 1 = Si , 0 = No
    showPrincipal(principal){
        if (principal==1) {
            return <td>Si</td>
        }else{
            return <td>No</td>
        }
    }

    render(){

        if (this.state.loading === true && this.state.data=== undefined) {
            return (
                <React.Fragment>
                <div className="d-flex justify-content-center">
                    <label>Cargando...</label> 
                    <div className="spinner-border text-primary ml-3" role="status">
                        <span className="sr-only">Loading...</span>
                    </div>
                </div>
                </React.Fragment>
            )
        }

        if (this.state.data.sucursales.length===0) {
            return(
                <React.Fragment>
                    <div className="container">
                    <form className="mb-3 mt-3">
                        <div className="row form-group col-12">
                            <label className="labelAlmacen mr-3">Empresa</label>
                            <select
                            required
                            className="btn btn-outline-dark dropdown-toggle col-xs-2 mr-4"
                            aria-haspopup="true"
                            name="empresa"
                            value={this.state.buscarEmpresa}
                            onChange={this.EmpresaChange}
                            >
                            <option>Seleccionar Empresa</option>
                            {this.state.dataEmpresas.empresas.map(empresa => {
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

                        <div className="row form-group col-12">
                        <input value={this.state.buscar} className="buscar mr-3" type="text" onChange={this.handleChange} name="buscar" placeholder="Buscar..."/>
                        <select className="buscarEstado mr-3" value={this.state.buscarEstado} onChange={this.EstadoChange}>
                            <option value="Activo">Activos</option>
                            <option value="Inactivo">Inactivos</option>
                        </select>
                        <Link to="/sucursales/add/" className="btnBuscarSucursal btn btn-primary" >
                        <span className="glyphicon glyphicon-plus"></span>Nuevo</Link>
                        </div>
                    </form>
                    <div>
                        <h3>No se encontraron sedes</h3>
                    </div>
                    </div>
                </React.Fragment>
            )
        }else{
            const filtrarSucursales = this.state.data.sucursales.filter((sucursales) => {
                return sucursales.Nombre.concat(sucursales.Codigo).toLowerCase().includes(this.state.buscar.toLowerCase()) 
                && sucursales.Estado===this.state.buscarEstado &&
                sucursales.RazonSocial === this.state.buscarEmpresa
      
            })

            if(this.state.error){
                return `Error: ${this.state.error.message}`;
            }

            if (filtrarSucursales.length===0) {
                return(
                    <React.Fragment>
                        <div className="container">
                        <form className="mb-3 mt-3">
                            <div className="row form-group col-12">
                                <label className="labelAlmacen mr-3">Empresa</label>
                                <select
                                required
                                className="btn btn-outline-dark dropdown-toggle col-xs-2 mr-4"
                                aria-haspopup="true"
                                name="empresa"
                                value={this.state.buscarEmpresa}
                                onChange={this.EmpresaChange}
                                >
                                <option>Seleccionar Empresa</option>
                                {this.state.dataEmpresas.empresas.map(empresa => {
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
    
                            <div className="row form-group col-12">
                            <input value={this.state.buscar} className="buscar mr-3" type="text" onChange={this.handleChange} name="buscar" placeholder="Buscar..."/>
                            <select className="buscarEstado mr-3" value={this.state.buscarEstado} onChange={this.EstadoChange}>
                                <option value="Activo">Activos</option>
                                <option value="Inactivo">Inactivos</option>
                            </select>
                            <Link to="/sucursales/add/" className="btnBuscarSucursal btn btn-primary" >
                            <span className="glyphicon glyphicon-plus"></span>Nuevo</Link>
                            </div>
                        </form>
                        <div>
                            <h3>No se encontraron sedes</h3>
                        </div>
                        </div>
                    </React.Fragment>
                )
            }

            return(
                <React.Fragment>
                    <div className="container">
                    <form className="mb-3 mt-3">
                    <div className="row form-group col-12">
                        <label className="labelAlmacen mr-3">Empresa</label>
                        <select
                        required
                        className="btn btn-outline-dark dropdown-toggle col-xs-2 mr-4"
                        aria-haspopup="true"
                        name="empresa"
                        value={this.state.buscarEmpresa}
                        onChange={this.EmpresaChange}
                        >
                        <option>Seleccionar Empresa</option>
                        {this.state.dataEmpresas.empresas.map(empresa => {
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
                        <div className="row form-group col-12">
                        <input value={this.state.buscar} className="buscar mr-3" type="text" onChange={this.handleChange} name="buscar" placeholder="Buscar..."/>
                        <select className="buscarEstado mr-3" value={this.state.buscarEstado} onChange={this.EstadoChange}>
                            <option value="Activo">Activos</option>
                            <option value="Inactivo">Inactivos</option>
                        </select>
                        <Link to="/sucursales/add/" className="btnBuscarSucursal btn btn-primary" >
                        <span className="glyphicon glyphicon-plus"></span>Nuevo</Link>
                        </div>
                    </form>

                    <div className="row">
                        <div id="tableSucursal">
                            <table className="table table-hover">
                                <thead className="text-center bg-dark text-white">
                                    <tr>
                                        <th>Nombre Localidad</th>
                                        <th>Responsable</th>
                                        <th>Ubigeo</th>
                                        <th>Dirección</th>
                                        <th>Principal</th>
                                        <th>Teléfono</th>
                                        <th>Celular</th>
                                        <th>Correo Electrónico</th>
                                        <th>Código</th>
                                        <th>Estado</th>
                                        <th>Acción</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        filtrarSucursales.map(suc=>{
                                            return(
                                                <tr key={suc.IdSucursal}>
                                                    <td>{suc.Nombre}</td>
                                                    <td>{suc.NombresEmpleado}</td>
                                                    <td>{suc.NombreUbigeo}</td>
                                                    <td>{suc.Direccion}</td>
                                                    {this.showPrincipal(suc.EsPrincipal)}
                                                    <td>{suc.Telefono}</td>
                                                    <td>{suc.Celular}</td>
                                                    <td>{suc.CorreoElectronico}</td>
                                                    <td>{suc.Codigo}</td>
                                                    <td>{suc.Estado}</td>
                                                    <td>
                                                        <Link to={"/sucursales/edit/"+suc.IdSucursal}
                                                        className="btnsSucursal btn btn-primary"
                                                        > 
                                                        editar
                                                        </Link>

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
                </React.Fragment>
            )
        }
    }
}

export default Sucursales;