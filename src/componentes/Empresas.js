import React from 'react';

class Empresas extends React.Component{

    constructor(){
        super()
        this.state={
            Query:'',
            ID:'',
            empresas:[]

        }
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
        if (window.confirm(`¿Dar de Baja a: ${RazonSocial}?`)) {
            fetch(`/api/empresa/BajaEmpresa/${IdEmpresa}`)
            window.location.href="/empresas"
        } 
    }

    DarAltaEmpresa(IdEmpresa,RazonSocial){
        if (window.confirm(`¿Activar a: ${RazonSocial}?`)) {
            fetch(`/api/empresa/AltaEmpresa/${IdEmpresa}`)
            window.location.href="/empresas"
        }
    }

    render(){
        return(
            <div className="container">
                <div className="row">
                    <div className="col s8">
                        <form>
                            <h3>Buscar </h3>
                            <input value={this.state.Query}
                                    onChange={event => this.onInputChange(event.target.value)}/>
                        </form>
                        <table>
                            <thead>
                                <tr>
                                    <th>Ruc</th>
                                    <th>Razón Social</th>
                                    <th>Dirección</th>
                                    <th>Teléfono</th>
                                    <th>Ubigeo</th>
                                    <th>Nombre Comercial</th>
                                    <th>Logo</th>
                                    <th>Página Web</th>
                                    <th>Correo Electrónico</th>
                                    <th>Sector</th>
                                    <th>Fecha de Constitución</th>
                                    <th>RepresentanteLegal</th>
                                    <th>Estado</th>
                                    <th>Acción</th>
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
                                                <td>{empresas.Sector}</td>
                                                <td>{empresas.FechaDeConstitucion}</td>
                                                <td>{empresas.RepresentanteLegal}</td>
                                                <td>{empresas.Estado}</td>
                                                <td>
                                                    <a href={"/empresas/edit/"+empresas.ID}> 
                                                       edit
                                                    </a>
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
        )
    }

}

export default Empresas;