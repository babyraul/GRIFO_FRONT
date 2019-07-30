import React from 'react';
import "react-moment";
import moment from "moment";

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
            ubigeoReg:[],
            ubigeoProv:[],
            ubigeoDis:[],
        }
        this.newEmpresa=this.newEmpresa.bind(this)
        this.handleChange=this.handleChange.bind(this)
        this.traerUbigeoPorRegion=this.traerUbigeoPorRegion.bind(this)
        this.traerUbigeoPorProvincia=this.traerUbigeoPorProvincia.bind(this)
        this.traerUbigeoPorDistrito=this.traerUbigeoPorDistrito.bind(this)
        this.handleSubmit = this.handleSubmit.bind(this);
}

componentDidMount(){
    this.traerUbigeoPorDistrito(6,1)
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

    console.log(this.state)
    //window.location.href="/empresas"
}

traerUbigeoPorRegion(){
    fetch('/api/ubigeos/ubigRegion').then(res=>res.json())
        .then(data=>{
            this.setState({ubigeoReg: data})
            console.log(data)
    })
}

traerUbigeoPorProvincia(idRegion){
    fetch('/api/ubigeos/ubigProvincia/'+idRegion).then(res=>res.json())
    .then(data=>{
        this.setState({ubigeoProv: data})
        console.log(data)
})
}

traerUbigeoPorDistrito(idRegion,idProvincia){
    fetch('/api/ubigeos/ubigDistrito/'+idRegion+'-'+idProvincia).then(res=>res.json())
    .then(data=>{
        this.setState({ubigeoDis: data})
        console.log(data)
})
}

handleChange(event){
    console.log(`Seleccionaste ${event.target.value}`);
    const {name,value}= event.target
    this.setState({
        [name]:value
    })
}

handleSubmit(e) {
    alert('Tu país es: ' + this.state.value);
    
    e.preventDefault();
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


                                <select name="region" onChange={this.handleChange} >{
                                    this.state.ubigeoReg.map((obj) => {
                                        return <option key={obj.IdUbigeo} value={obj.CodRegion}>{obj.NombreUbigeo}</option>
                                    })
                                }</select>

                                <select name="provincia" onChange={this.handleChange}>{
                                    this.state.ubigeoProv.map((obj) => {
                                        return <option key={obj.IdUbigeo} value={obj.CodProvincia}>{obj.NombreUbigeo}</option>
                                    })
                                }</select>

                                <select name="IdUbigeo" onChange={this.handleChange}>{
                                    this.state.ubigeoDis.map((obj) => {
                                        return <option key={obj.IdUbigeo} value={obj.IdUbigeo}>{obj.NombreUbigeo}</option>
                                    })
                                }</select>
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
                                    <input name="FechaDeConstitucion" onChange={this.handleChange} type="date" placeholder="Fecha De Constitución" />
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