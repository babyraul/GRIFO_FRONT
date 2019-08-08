import React from 'react';
import "react-moment";
//import FileUploader from "./FileUploader.jsx";
import PageLoading from './PageLoading.js';

class AddEmpresa extends React.Component{

constructor(){
    
    super()
        this.state={
            Ruc:'',
            RazonSocial: '',
            Direccion: '',
            Telefono:'',
            TelefonoDos:'',
            TelefonoTres:'',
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
            data: {
                ubigeos:[]
            },
            ubigeoReg:[],
            ubigeoProv:[],
            ubigeoDis:[],
            valueRegion:'01',
            valueProvincia:'01',
            valueDistrito:'01'
        }
        this.newEmpresa=this.newEmpresa.bind(this)
        this.handleChange=this.handleChange.bind(this)
        this.RegionChange=this.RegionChange.bind(this)
        this.getUbigeo= this.getUbigeo.bind(this)
        this.ProvinciaChange=this.ProvinciaChange.bind(this)
        this.DistritoChange=this.DistritoChange.bind(this)
        this.traerUbigeoPorRegion=this.traerUbigeoPorRegion.bind(this)
        this.traerUbigeoPorProvincia=this.traerUbigeoPorProvincia.bind(this)
        this.traerUbigeoPorDistrito=this.traerUbigeoPorDistrito.bind(this)
        this.handleSubmit = this.handleSubmit.bind(this);
        this.validarExt = this.validarExt.bind(this);
        //this.onClick = this.onClick.bind(this);
}

componentDidMount = () =>{
    this.getUbigeo()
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
getUbigeo = async () => {
    this.setState({loading:true, error:null})
    try {
        const response = await fetch('/api/ubigeos/ubigRegion');
        const data = await response.json();
        console.log(data.ubigeos[0].CodRegion)
        this.setState({
            loading: false,
            data: data,
            valueRegion: data.ubigeos[0].CodRegion, 
            valueProvincia: data.ubigeos[0].CodProvincia, 
            IdUbigeo: data.ubigeos[0].IdUbigeo, 
            valueDistrito: data.ubigeos[0].IdUbigeo
        })
        await Promise.all([
            this.traerUbigeoPorRegion(), 
            this.traerUbigeoPorProvincia(data[0].CodRegion), 
            this.traerUbigeoPorDistrito(data[0].CodRegion,data[0].CodProvincia)
       ])
    }catch(error){
        this.setState({loading: false, error: error})
    }
}


newEmpresa = (e) =>{
    
    fetch('/api/empresas/',{
        method:'POST',
        body:JSON.stringify({
            Ruc: this.state.Ruc,
            RazonSocial: this.state.RazonSocial,
            Direccion: this.state.Direccion,
            Telefono:this.state.Telefono,
            TelefonoDos:this.state.TelefonoDos,
            TelefonoTres:this.state.TelefonoTres,
            IdUbigeo:this.state.IdUbigeo,
            NombreComercial:this.state.NombreComercial,
            Logo:this.state.Logo,
            PaginaWeb:this.state.PaginaWeb,
            CorreoElectronico:this.state.CorreoElectronico,
            CorreoElectronicoDos:this.state.CorreoElectronicoDos,
            CorreoElectronicoTres:this.state.CorreoElectronicoTres,
            Sector:this.state.Sector,
            FechaDeConstitucion:this.state.FechaDeConstitucion,
            RepresentanteLegal:this.state.RepresentanteLegal
        }),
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



// traerUbigeoPorProvincia = (event) => {
//     this.setState({loading:true, error:null})
//     try {
//         this.state.ubigeoProv = this.state.data.ubigeos.filter((ubigeo) => {
//             return ubigeo.NombreUbigeo && ubigeo.CodRegion === this.state.valueRegion && ubigeo.CodDistrito === event.target.value
//         })
//         console.log(this.state.ubigeoProv)
//     }catch(error){
//         this.setState({loading: false, error: error})
//     }
// }

// traerUbigeoPorDistrito = async(idRegion,idProvincia) => {
//     this.setState({loading:true, error:null})
//     try {
//         const response = await fetch('/api/ubigeos/ubigDistrito/'+idRegion+'-'+idProvincia);
//         const data = await response.json();
//         this.setState({
//             loading: false,
//             ubigeoDis: data
//     })
//     }catch(error){
//         this.setState({loading: false, error: error})
//     }
// }

traerUbigeoPorRegion = () =>{

    this.state.ubigeoReg = this.state.data.ubigeos.filter((ubigeoR) => {
        return ubigeoR.CodProvincia === '00' && ubigeoR.CodDistrito === '00'
    })

  }

traerUbigeoPorProvincia = (idRegion) =>{

    this.state.ubigeoProv = this.state.data.ubigeos.filter((ubigeoP) => {
        return ubigeoP.CodRegion === idRegion && ubigeoP.CodProvincia != '00' && ubigeoP.CodDistrito === '00'
    })
    console.log(this.state.ubigeoProv)
    this.setState({valueProvincia: this.state.ubigeoProv[0].CodProvincia})

}

traerUbigeoPorDistrito = (idRegion,idProvincia) => {

    this.state.ubigeoDis = this.state.data.ubigeos.filter((ubigeoD) => {
        return ubigeoD.CodRegion ===  idRegion && ubigeoD.CodProvincia === idProvincia && (ubigeoD.Ubigeo != null)
    })
    this.setState({valueDistrito: this.state.ubigeoDis[0].IdUbigeo, IdUbigeo: this.state.ubigeoDis[0].IdUbigeo})

  }

RegionChange = (event) => {
    //console.log(`Region ${event.target.value}`);
    this.setState({valueRegion: event.target.value })
    this.traerUbigeoPorProvincia(event.target.value);
    this.traerUbigeoPorDistrito(event.target.value,this.state.ubigeoProv[0].CodProvincia);
     //***********
    // this.state.ubigeoReg = this.state.data.ubigeos.filter(async (ubigeoR) => {
    //     this.state.valueRegion = event.target.value
    //     return ubigeoR.NombreUbigeo && ubigeoR.CodProvincia === '00' && ubigeoR.CodDistrito === '00'
    // })

    // this.state.ubigeoProv = this.state.data.ubigeos.filter((ubigeoP) => {
    //     this.state.valueProvincia = '01'
    //     return ubigeoP.NombreUbigeo && ubigeoP.CodRegion === event.target.value && ubigeoP.CodDistrito === '01'
    // })
    // this.state.ubigeoDis = this.state.data.ubigeos.filter((ubigeoD) => {
    //     this.state.valueDistrito = '01'
    //     return ubigeoD.NombreUbigeo && ubigeoD.CodRegion ===  this.state.valueRegion && ubigeoD.CodProvincia === '01' && (ubigeoD.Ubigeo != null)
    // })
    
    
    //this.traerUbigeoPorDistrito(event.target.value,'01');
}

ProvinciaChange = (event) => {
    this.setState({valueProvincia: event.target.value,IdUbigeo: event.target.value,valueDistrito: event.target.value  })
    this.traerUbigeoPorDistrito(this.state.valueRegion, event.target.value );
}

DistritoChange = (event) =>{
    this.setState({IdUbigeo: event.target.value,valueDistrito: event.target.value })
}

handleSubmit = (e) => {
    e.preventDefault();
  }

  handleChange = (event) =>{
    const {name,value}= event.target
    this.setState({
        [name]:value
    })

}

validarExt = () =>{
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

render = () =>{
    
    if(this.state.loading === true){
        return <PageLoading/>;
    }

    
    if(this.state.data.error){
        return `Error: ${this.state.error.message}`;
    }

    return(
        
        <div className="container"  >
               <div className="row" >
                    
                        <form onSubmit={this.newEmpresa}>
                            <div className="row" >
                                <div className="col s12">
                                    Ruc <input required
                                          name="Ruc" 
                                          onChange={this.handleChange} 
                                          type="text"
                                          autoFocus/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s12">
                                    Razón Social  <input required
                                                    name="RazonSocial" 
                                                    onChange={this.handleChange} 
                                                    type="text"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s12">
                                    Dirección <input
                                                required 
                                                name="Direccion" 
                                                onChange={this.handleChange} 
                                                type="text"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s6">
                                    Teléfono  <input 
                                                required
                                                name="Telefono" 
                                                onChange={this.handleChange} 
                                                type="text"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s6">
                                    Teléfono Dos  <input 
                                                name="TelefonoDos" 
                                                onChange={this.handleChange} 
                                                type="text"
                                                placeholder="Opcional"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s6">
                                    Teléfono Tres  <input 
                                                name="TelefonoTres" 
                                                onChange={this.handleChange} 
                                                type="text"
                                                placeholder="Opcional"/>
                                </div>
                            </div>
                            <div className="row">
                                <div className="btn-group dropright">
                                Ubigeo 

                                <select required className="btn btn-outline-dark dropdown-toggle" aria-haspopup="true" aria-expanded="false" name="region" value={this.state.valueRegion} onChange={this.RegionChange} >{
                                    this.state.ubigeoReg.map((obj) => {
                                        return <option key={obj.IdUbigeo} value={obj.CodRegion}>{obj.NombreUbigeo}</option> 
                                    })
                                    
                                }</select>

                                <select required className="btn btn-outline-secondary dropdown-toggle" aria-haspopup="true" aria-expanded="false" name="provincia" value={this.state.valueProvincia} onChange={this.ProvinciaChange}>{
                                    this.state.ubigeoProv.map((obj) => {
                                        return <option key={obj.IdUbigeo} value={obj.CodProvincia}>{obj.NombreUbigeo}</option>
                                    })
                                }</select>

                                <select required className="btn btn-outline-dark dropdown-toggle" aria-haspopup="true" aria-expanded="false"  id="distrito" value={this.state.valueDistrito} name="IdUbigeo" onChange={this.DistritoChange}>{
                                    this.state.ubigeoDis.map((obj) => {
                                        return <option key={obj.IdUbigeo} value={obj.IdUbigeo}>{obj.NombreUbigeo}</option>
                                    })
                                }</select>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col s12">
                                    Nombre Comercial <input 
                                                        required
                                                        name="NombreComercial" 
                                                        onChange={this.handleChange} 
                                                        type="text"/>
                                </div>
                            </div>
                            
                            <div className="input-group mb-3">
                            <div className="input-group-prepend">
                                <span className="input-group-text" id="inputGroupFileAddon01">Logo</span>
                            </div>
                                <div className="custom-file">
                                    {/*Logo <FileUploader ref="uploader" name="Logo"/>*/}
                                    <input 
                                        required 
                                        type="file" 
                                        className="custom-file-input" 
                                        aria-describedby="inputGroupFileAddon01" 
                                        id="logoInput" name="Logo" 
                                        onChange={this.validarExt}>
                                    </input>
                                    <label className="custom-file-label">Selecciona una imagen</label>
                                    
                                </div>
                                
                            </div>
                            <div id="visorLogo">
                                    </div>
                            <div className="row">
                                <div className="col s12">
                                Página Web <input name="PaginaWeb" onChange={this.handleChange} type="url"/>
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
                            <button className="btn btn-primary" type="button">Guardar</button>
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