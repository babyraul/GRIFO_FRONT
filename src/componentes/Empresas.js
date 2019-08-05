import React from 'react';
import Moment from 'react-moment';
import './styles/tabla.css';


class Empresas extends React.Component{

    constructor(){
        super()
        this.state={
            Query:'',
            ID:'',
            empresas:[]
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

    obtenerEmpresas(){
        fetch('/api/empresas').then(res=>res.json())
        .then(data=>{
            this.setState({empresas: data})
            console.log(this.state.empresas)
        })
    }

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
        return(
            <div className="container" >
                <div  className="row">
                    <div className="col s8" >
                        <form>
                            <input id="buscar" type="text" placeholder="Buscar" value={this.state.Query}
                                    onChange={event => this.onInputChange(event.target.value)}/>
                            <a href="/empresas/add" className="btn btn-primary" >Nuevo</a>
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
                                    this.state.empresas.map(empresas=>{
                                        return(
                                            <tr key={empresas.ID}>
                                                <td>{empresas.Ruc}</td>
                                                <td>{empresas.RazonSocial}</td>
                                                <td>{empresas.Direccion}</td>
                                                <td>{empresas.Telefono}</td>
                                                <td>{empresas.Ubigeo}</td>
                                                <td>{empresas.NombreComercial}</td>
                                                <td>{empresas.Logo}</td>
                                                <td>{empresas.PaginaWeb}</td>
                                                <td>{empresas.CorreoElectronico}</td>
                                                <td>{empresas.CorreoElectronicoDos}</td>
                                                <td>{empresas.CorreoElectronicoTres}</td>
                                                <td>{empresas.Sector}</td>
                                                <td><Moment format="DD/MM/YYYY">{empresas.FechaDeConstitucion}</Moment></td>
                                                <td>{empresas.RepresentanteLegal}</td>
                                                <td>{empresas.Estado}</td>
                                                <td>
                                                    <a href={"/empresas/edit/"+empresas.ID}> 
                                                       editar
                                                    </a>
                                                    <br></br>
                                                    {this.EstadoEmpresa(empresas.Estado,
                                                        empresas.ID, empresas.RazonSocial)}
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