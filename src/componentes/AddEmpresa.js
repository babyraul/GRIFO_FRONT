import React from 'react';

class AddEmpresa extends React.Component{

constructor(){
    super()
        this.state={
            Ruc:'',
            RazonSocial: '',
            Direccion: '',
            Telefono:'',
            IdUbigeo:'',
            NombreComercial:'',
            Logo:'',
            PaginaWeb:'',
            CorreoElectronico:'',
            Sector:'',
            FechaDeConstitucion:'',
            RepresentanteLegal:'',
            ubigeos:[]
        }
        this.newEmpresa=this.newEmpresa.bind(this)
        this.handleChange=this.handleChange.bind(this)
        this.traerUbigeoPorRegion=this.traerUbigeoPorRegion.bind(this)
        
}

componentDidMount(){
    this.traerUbigeoPorRegion()
}

newEmpresa(e){
    fetch('/api/empresas/',{
        method:'POST',
        body:JSON.stringify(this.state),
        headers:{
            'Accept':'application/json',
            'Content-Type':'application/json'
        }
    })
    .then(res=>res.json())
    .then(data=>console.log(data))
    .catch(err=>console.log(err))
    e.preventDefault()
    window.location.href="/empresas"
}

traerUbigeoPorRegion(){
    fetch('/api/ubigeos/ubigRegion').then(res=>res.json())
        .then(data=>{
            this.setState({ubigeos: data})
            console.log(data)
    })
}

handleChange(e){
    const {name,value}= e.target
    this.setState({
        [name]:value
    })
}


render(){
    return(
        <div className="container">
            <div className="row">
                <div className="card">
                    <div className="card-content">
                        <form onSubmit={this.newEmpresa}>
                            <div className="row">
                                <div className="col s12">
                                    <input name="Ruc" onChange={this.handleChange} type="text" placeholder="Ruc"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s12">
                                    <input name="RazonSocial" onChange={this.handleChange} type="text" placeholder="Razón Social"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s12">
                                    <input name="Direccion" onChange={this.handleChange} type="text" placeholder="Dirección"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s6">
                                    <input name="Telefono" onChange={this.handleChange} type="text" placeholder="Teléfono"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s6">
        
                                <select>{
                                    this.state.ubigeos.map((obj) => {
                                        return <option value={obj.IdUbigeo}>{obj.NombreUbigeo}</option>
                                    })
                                }</select>



                                    <input name="IdUbigeo" onChange={this.handleChange} type="text" placeholder="Ubigeo"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s12">
                                    <input name="NombreComercial" onChange={this.handleChange} type="text" placeholder="Nombre Comercial"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s12">
                                    <input name="Logo" onChange={this.handleChange} type="text" placeholder="Logo"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s12">
                                    <input name="PaginaWeb" onChange={this.handleChange} type="text" placeholder="Página Web"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s12">
                                    <input name="CorreoElectronico" onChange={this.handleChange} type="text" placeholder="Correo Electrónico"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s12">
                                    <input name="Sector" onChange={this.handleChange} type="text" placeholder="Sector"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s12">
                                    <input name="FechaDeConstitucion" onChange={this.handleChange} type="date" placeholder="Fecha De Constitución"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s12">
                                    <input name="RepresentanteLegal" onChange={this.handleChange} type="text" placeholder="Representante Legal"/>
                                </div>
                            </div>
                            <button type="submit">Guardar</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

}

export default AddEmpresa