import React from 'react';
import "react-moment";
//import FileUploader from "./FileUploader.jsx";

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
            CorreoElectronicoDos:'',
            CorreoElectronicoTres:'',
            Sector:'',
            FechaDeConstitucion:'',
            RepresentanteLegal:'',
            ubigeoReg:[],
            ubigeoProv:[],
            ubigeoDis:[],
            valueRegion:null,
        }
        this.newEmpresa=this.newEmpresa.bind(this)
        this.handleChange=this.handleChange.bind(this)
        this.RegionChange=this.RegionChange.bind(this)
        this.ProvinciaChange=this.ProvinciaChange.bind(this)
        this.traerUbigeoPorRegion=this.traerUbigeoPorRegion.bind(this)
        this.traerUbigeoPorProvincia=this.traerUbigeoPorProvincia.bind(this)
        this.traerUbigeoPorDistrito=this.traerUbigeoPorDistrito.bind(this)
        this.handleSubmit = this.handleSubmit.bind(this);
        this.validarExt = this.validarExt.bind(this);
        //this.onClick = this.onClick.bind(this);
}

componentDidMount(){
    this.traerUbigeoPorRegion()
}

/*onClick(e) { //Accedemos al objeto de archivos almacenados en el componente de captura de imagen a través del método 'getFileObject'
    e.preventDefault();
     
    var url = 'http://nowhere.com',
        fileObject = this.refs.uploader.getFileObject(),
        formData = new FormData(document.getElementById('form')); //
         
    if (undefined === fileObject) return;
     
    formData.append('file', fileObject);
    fetch(url, {
        method: 'POST',
        body: formData
    });
}
*/
validarExt(){
    var logoInput = document.getElementById('logoInput');
    var archivoRuta = logoInput.value;
    var extPermitidas = /(.png|.jpg|.jpeg|.PNG|.JPG|.JPEG)$/i;

    if (!extPermitidas.exec(archivoRuta)){
        alert('Sube una imagen');
        logoInput.value='';
        document.getElementById('visorLogo').innerHTML = '';
        return false;
    }
    else{
        if(logoInput.files && logoInput.files[0]){
            var visor = new FileReader();
            visor.onload = (e) => {
                document.getElementById('visorLogo').innerHTML = '<embed src="' + e.target.result+'" >';
            }
            visor.readAsDataURL(logoInput.files[0]);
            //console.log(logoInput.files[0].name);
        }
    }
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
    window.location.href="/empresas"
}

traerUbigeoPorRegion = async () => {
    this.setState({loading:true, error:null})
    try {
        const response = await fetch('/api/ubigeos/ubigRegion');
        const data = await response.json();
        this.setState({
        loading: false,
            ubigeoReg: data
    })
    }catch(error){
        this.setState({loading: false, error: error})
    }
}

traerUbigeoPorProvincia = async(idRegion) => {
    this.setState({loading:true, error:null})
    try {
        const response = await fetch('/api/ubigeos/ubigProvincia/'+idRegion);
        const data = await response.json();
        this.setState({
            loading: false,
            ubigeoProv: data
    })
    }catch(error){
        this.setState({loading: false, error: error})
    }
}

traerUbigeoPorDistrito = async(idRegion,idProvincia) => {
    this.setState({loading:true, error:null})
    try {
        const response = await fetch('/api/ubigeos/ubigDistrito/'+idRegion+'-'+idProvincia);
        const data = await response.json();
        this.setState({
            loading: false,
            ubigeoDis: data
    })
    }catch(error){
        this.setState({loading: false, error: error})
    }
}

handleChange = (event) =>{
    const {name,value}= event.target
    this.setState({
        [name]:value
    })

}

RegionChange = (event) => {
    //console.log(`Region ${event.target.value}`);
    this.setState({
        valueRegion: event.target.value
    })
    this.traerUbigeoPorProvincia(event.target.value);
    this.traerUbigeoPorDistrito(event.target.value,'01');
}

ProvinciaChange = (event) => {
    //console.log(`Provincia ${event.target.value}`);
    this.traerUbigeoPorDistrito(this.state.valueRegion, event.target.value);
}

handleSubmit = (e) => {
    e.preventDefault();
  }


render(){
    return(
        <div className="container"  >
            <div className="row" >
                    
                        <form onSubmit={this.newEmpresa}>
                            <div className="row" >
                                <div className="col s12">
                                    Ruc <input name="Ruc" onChange={this.handleChange} type="text"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s12">
                                    Razón Social <input name="RazonSocial" onChange={this.handleChange} type="text"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s12">
                                    Dirección <input name="Direccion" onChange={this.handleChange} type="text"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s6">
                                    Teléfono <input name="Telefono" onChange={this.handleChange} type="text"/>
                                </div>
                            </div>
                            <div className="row">
                                <div class="btn-group dropright">
                                Ubigeo 

                                <select class="btn btn-outline-dark dropdown-toggle" aria-haspopup="true" aria-expanded="false" name="region" onClick={this.RegionChange} >{
                                    this.state.ubigeoReg.map((obj) => {
                                        return <option key={obj.IdUbigeo} value={obj.CodRegion}>{obj.NombreUbigeo}</option> 
                                    })
                                    
                                }</select>

                                <select class="btn btn-outline-secondary dropdown-toggle" aria-haspopup="true" aria-expanded="false" name="provincia" onClick={this.ProvinciaChange}>{
                                    this.state.ubigeoProv.map((obj) => {
                                        return <option key={obj.IdUbigeo} value={obj.CodProvincia}>{obj.NombreUbigeo}</option>
                                    })
                                }</select>

                                <select class="btn btn-outline-dark dropdown-toggle" aria-haspopup="true" aria-expanded="false" name="IdUbigeo" onClick={this.handleChange}>{
                                    this.state.ubigeoDis.map((obj) => {
                                        return <option key={obj.IdUbigeo} value={obj.IdUbigeo}>{obj.NombreUbigeo}</option>
                                    })
                                }</select>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s12">
                                    Nombre Comercial <input name="NombreComercial" onChange={this.handleChange} type="text"/>
                                </div>
                            </div>
                            
                            <div class="input-group mb-3">
                            <div class="input-group-prepend">
                                <span class="input-group-text" id="inputGroupFileAddon01">Logo</span>
                            </div>
                                <div class="custom-file">
                                    {/*Logo <FileUploader ref="uploader" name="Logo"/>*/}
                                    <input type="file" class="custom-file-input" aria-describedby="inputGroupFileAddon01" id="logoInput" name="Logo" onChange={this.validarExt}></input>
                                    <label class="custom-file-label" for="inputGroupFile01">Selecciona una imagen</label>
                                    
                                </div>
                                
                            </div>
                            <div id="visorLogo">
                                    </div>
                            <div className="row">
                                <div className="col s12">
                                Página Web <input name="PaginaWeb" onChange={this.handleChange} type="text"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s12">
                                Correo Electrónico <input name="CorreoElectronico" onChange={this.handleChange} type="text" />
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s12">
                                Correo Electrónico Dos <input name="CorreoElectronicoDos" onChange={this.handleChange} type="text" placeholder="Opcional"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s12">
                                Correo Electrónico Tres<input name="CorreoElectronicoTres" onChange={this.handleChange} type="text" placeholder="Opcional" />
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s12">
                                Sector <input name="Sector" onChange={this.handleChange} type="text" />
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s12">
                                Fecha De Constitución <input name="FechaDeConstitucion" onChange={this.handleChange} type="date"  />
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s12">
                                Representante Legal <input name="RepresentanteLegal" onChange={this.handleChange} type="text" />
                                </div>
                            </div>
                            <button type="submit">Guardar</button>
                            <a className="btn btn-secondary" href="/empresas">
                        Cancelar
                      </a>
                        </form>
            </div>
        </div>
    )
}

}

export default AddEmpresa