import React from 'react';
import "react-moment";
import FileUploader from "./FileUploader.jsx";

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
            valueRegion:null,
            selectedFile: null
        }
        this.newEmpresa=this.newEmpresa.bind(this)
        this.handleChange=this.handleChange.bind(this)
        this.RegionChange=this.RegionChange.bind(this)
        this.ProvinciaChange=this.ProvinciaChange.bind(this)
        this.traerUbigeoPorRegion=this.traerUbigeoPorRegion.bind(this)
        this.traerUbigeoPorProvincia=this.traerUbigeoPorProvincia.bind(this)
        this.traerUbigeoPorDistrito=this.traerUbigeoPorDistrito.bind(this)
        this.handleSubmit = this.handleSubmit.bind(this);
        this.fileSelectedHandler = this.fileSelectedHandler.bind(this)
        this.onClick = this.onClick.bind(this);
}

componentDidMount(){
    this.traerUbigeoPorRegion()
}

onClick(e) {
    e.preventDefault();
     
    var url = 'http://nowhere.com',
        fileObject = this.refs.uploader.getFileObject(),
        formData = new FormData(document.getElementById('form'));
         
    if (undefined === fileObject) return;
     
    formData.append('file', fileObject);
    fetch(url, {
        method: 'POST',
        body: formData
    });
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

fileSelectedHandler = event =>{
    console.log(event.target.files[0]);
    this.setState({
        
        selectedFile: event.target.files[0]
    })
}

handleChange(event){
    const {name,value}= event.target
    this.setState({
        [name]:value
    })

}

RegionChange(event){
    console.log(`Region ${event.target.value}`);
    this.setState({
        valueRegion: event.target.value
    })
    this.traerUbigeoPorProvincia(event.target.value);
}
ProvinciaChange(event){
    console.log(`Provincia ${event.target.value}`);
    this.traerUbigeoPorDistrito(this.state.valueRegion, event.target.value);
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


                                <select name="region" onChange={this.RegionChange} >{
                                    this.state.ubigeoReg.map((obj) => {
                                        return <option key={obj.IdUbigeo} value={obj.CodRegion}>{obj.NombreUbigeo}</option> 
                                    })
                                    
                                }</select>

                                <select name="provincia" onClick={this.ProvinciaChange}>{
                                    this.state.ubigeoProv.map((obj) => {
                                        return <option key={obj.IdUbigeo} value={obj.CodProvincia}>{obj.NombreUbigeo}</option>
                                    })
                                }</select>

                                <select name="IdUbigeo" onClick={this.handleChange}>{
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
                                    <FileUploader ref="uploader" name="Logo"/>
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