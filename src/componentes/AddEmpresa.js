import React from 'react';
import "react-moment";
import "../../node_modules/bootstrap/dist/css/bootstrap.min.css" ;
import { validarInputsEmpresa } from "./empresasComponentes/EmpresasValidator.js";
import { notificationAdd,notificationError } from './empresasComponentes/EmpresasNotify.js'
import PageLoading from './PageLoading.js';
import './styles/tabla.css';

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
            Sector:'Comercial',
            FechaDeConstitucion:'',
            RepresentanteLegal:'',
            Firma:"",
            Retenedor:"Inactivo",
            Percepcion:"Inactivo",
            IdPlanSunat:1,

            Errores: {
                Ruc: "",
                RazonSocial: "",
                Direccion: "",
                Telefono: "",
                TelefonoDos: "",
                TelefonoTres: "",
                NombreComercial: "",
                PaginaWeb: "",
                CorreoElectronico: "",
                CorreoElectronicoDos:"",
                CorreoElectronicoTres:"",
                Sector: "",
                RepresentanteLegal: ""
            },

            data: {
                ubigeos:[]
            },
            dataP:{
                planesSunat:[]
            },

            checkRetenedor:false,
            checkPercepcion:false,
            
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
        // this.retenedorPercepcion = this.retenedorPercepcion.bind(this);
        this.getUbigeo= this.getUbigeo.bind(this)
        this.getPlanesSunat= this.getPlanesSunat.bind(this)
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
    this.getUbigeo();
    this.getPlanesSunat();
    // this.retenedorPercepcion(this.state.Retenedor,this.state.Percepcion);
}

getPlanesSunat = async() => {
    this.setState({loading:true, error:null})
    try {
        const response = await fetch('/api/planesSunat/planes');
        const data = await response.json();
        //console.log(data.planesSunat)
        this.setState({
            loading: false,
            dataP: data
        })
    }catch(error){
        this.setState({loading: false, error: error})
    }
}

getUbigeo = async () => {
    this.setState({loading:true, error:null})
    try {
        const response = await fetch('/api/ubigeos/ubigRegion');
        const data = await response.json();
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
RetenedorChange = () =>{
    if(this.state.Retenedor === "Activo"){
        this.setState({Retenedor: "Inactivo",checkRetenedor: false })
    }else{
        this.setState({Retenedor: "Activo",checkRetenedor: true})
    }
    console.log("retenedorChange: ",this.state.Retenedor)
}

PercepcionChange = () =>{
    if(this.state.Percepcion === "Activo"){
        this.setState({Percepcion: "Inactivo",checkPercepcion: false })
    }else{
        this.setState({Percepcion: "Activo",checkPercepcion: true})
    }
}

// retenedorPercepcion = (Retenedor,Percepcion) => {
//     if(Retenedor === "Activo" && Percepcion === "Activo"){
//         this.setState({
//            checkRetenedor: true,
//            checkPercepcion: true

//        })
//    }else if(Retenedor === "Activo" && Percepcion === "Inactivo"){
//        this.setState({
//            checkRetenedor: true,
//            checkPercepcion: false
//        })
//    }else if(Retenedor === "Inactivo" && Percepcion === "Activo"){
//        this.setState({
//            checkRetenedor: false,
//            checkPercepcion: true
//        })
//    }else if(Retenedor === "Inactivo" && Percepcion === "Inactivo"){
//        this.setState({
//            checkRetenedor: false,
//            checkPercepcion: false
//        })
//    }
// }


newEmpresa = (e) =>{
    
    let valido = true
    Object.values(this.state.Errores).forEach(val=>{
      val.length>1 && (valido=false)
    })
    console.log(this.state.Percepcion);
    if(valido){
        notificationAdd()
        fetch('/api/empresas',{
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
                RepresentanteLegal:this.state.RepresentanteLegal,
                Firma:this.state.Firma,
                Retenedor:this.state.Retenedor,
                Percepcion:this.state.Percepcion,
                IdPlanSunat:this.state.IdPlanSunat
            }),
            headers:{
                'Accept':'application/json',
                'Content-Type':'application/json'
            }
        })
        .then(res=>res.json())
        .then(data=>console.log(data))
        .catch(err=>console.log(err))
        
    } else {
        notificationError()
    }
    e.preventDefault()
    this.props.history.push('/empresas');
}

traerUbigeoPorRegion = () =>{

    this.state.ubigeoReg = this.state.data.ubigeos.filter((ubigeoR) => {
        return ubigeoR.CodProvincia === '00' && ubigeoR.CodDistrito === '00'
    })

  }

traerUbigeoPorProvincia = (idRegion) =>{

    this.state.ubigeoProv = this.state.data.ubigeos.filter((ubigeoP) => {
        return ubigeoP.CodRegion === idRegion && ubigeoP.CodProvincia != '00' && ubigeoP.CodDistrito === '00'
    })
    this.setState({valueProvincia: this.state.ubigeoProv[0].CodProvincia})

}

traerUbigeoPorDistrito = (idRegion,idProvincia) => {

    this.state.ubigeoDis = this.state.data.ubigeos.filter((ubigeoD) => {
        return ubigeoD.CodRegion ===  idRegion && ubigeoD.CodProvincia === idProvincia && (ubigeoD.Ubigeo != null)
    })
    this.setState({valueDistrito: this.state.ubigeoDis[0].IdUbigeo, IdUbigeo: this.state.ubigeoDis[0].IdUbigeo})

  }

  PlanChange = (event) => {
    this.setState({IdPlanSunat: event.target.value })
    console.log(event.target.value);
}

RegionChange = (event) => {
    this.setState({valueRegion: event.target.value })
    this.traerUbigeoPorProvincia(event.target.value);
    this.traerUbigeoPorDistrito(event.target.value,this.state.ubigeoProv[0].CodProvincia);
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
    
    let Errores = this.state.Errores;
    validarInputsEmpresa(Errores, name, value);
    this.setState({ 
        Errores, 
        [name]: value 
    });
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
        }
    }
}

validarExtFirma = () =>{
    var FirmaInput = document.getElementById('FirmaInput');
    var archivoRuta = FirmaInput.value;
    var extPermitidas = /(.png|.jpg|.jpeg|.PNG|.JPG|.JPEG)$/i;

    if (!extPermitidas.exec(archivoRuta)){
        alert('Sube una imagen');
        FirmaInput.value='';
        document.getElementById('visorFirma').innerHTML = '';
        return false;
    }
    else{
        if(FirmaInput.files && FirmaInput.files[0]){
            var visor = new FileReader();
            visor.onload = (e) => {
                document.getElementById('visorFirma').innerHTML = '<embed src="' + e.target.result+'" >';
            }
            visor.readAsDataURL(FirmaInput.files[0]);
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
        
        <div className="container text-right">
            <div className="row justify-content-md-center">
                <div className="col col-lg-12"  >
                    <div className="card cardEmpresas bg-light ">
                    <div className=" bg-dark text-white text-center card-header">Nueva Empresa</div>
                    <div className="card-body">

                        <form onSubmit={this.newEmpresa}>
                            <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
                                <li className="nav-item">
                                    <a className="nav-link active" id="pills-home-tab" data-toggle="pill" href="#pills-home" role="tab" aria-controls="pills-home" aria-selected="true">Datos Generales</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" id="pills-profile-tab" data-toggle="pill" href="#pills-profile" role="tab" aria-controls="pills-profile" aria-selected="false">Logo y Firmas</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" id="pills-contact-tab" data-toggle="pill" href="#pills-contact" role="tab" aria-controls="pills-contact" aria-selected="false">Configuraciones</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" id="pills-estado-tab" data-toggle="pill" href="#pills-estado" role="tab" aria-controls="pills-estado" aria-selected="false">Estados</a>
                                </li>
                            </ul>
                            <div className="tab-content" id="pills-tabContent">
                                <div className="tab-pane fade show active" id="pills-home" role="tabpanel" aria-labelledby="pills-home-tab">
                                            <div className="row form-group col-12">
                                                <label className="col-3" >Ruc</label> 
                                                <input required
                                                    name="Ruc" 
                                                    className="form-control col-9" 
                                                    onChange={this.handleChange} 
                                                    type="text" 
                                                    autoFocus/>
                                                <div className="labelValidEmpresa">
                                                    {this.state.Errores.Ruc.length > 0 && (<span>{this.state.Errores.Ruc}</span>)}
                                                </div>
                                            </div>

                                            <div className="row form-group col-12">
                                                <label className="col-3" >Razón Social  </label>
                                                <input required
                                                    name="RazonSocial" 
                                                    className="form-control col-9" 
                                                    onChange={this.handleChange} 
                                                    type="text"/>
                                                <div className="labelValidEmpresa">
                                                    {this.state.Errores.RazonSocial.length > 0 && (
                                                    <span>{this.state.Errores.RazonSocial}</span>
                                                    )}
                                                </div>
                                            </div>
                                                
                                            <div className="row form-group col-12 ">
                                                <label className="col-3" >Dirección</label>
                                                <input  required 
                                                    name="Direccion" 
                                                    className="form-control col-9" 
                                                    onChange={this.handleChange} 
                                                    type="text"/>
                                                <div className="labelValidEmpresa">
                                                    {this.state.Errores.Direccion.length > 0 && (
                                                        <span>{this.state.Errores.Direccion}</span>
                                                    )}
                                                </div>
                                            </div>
                                                
                                                <div className="row form-group col-12 ">
                                                    <label className="col-3" >Teléfonos </label>
                                                    <input 
                                                        required
                                                        className="form-control col-3" 
                                                        id="Telefono"
                                                        name="Telefono" 
                                                        onChange={this.handleChange} 
                                                        type="text"/>
                                                    <input 
                                                        name="TelefonoDos" 
                                                        className="form-control col-3" 
                                                        onChange={this.handleChange} 
                                                        type="text"
                                                        placeholder="Opcional"/>
                                                    <input 
                                                        name="TelefonoTres" 
                                                        className="form-control col-3" 
                                                        onChange={this.handleChange} 
                                                        type="text"
                                                        placeholder="Opcional"/>
                                                </div>
                                                <div className="row form-group col-12 ">
                                                    <div className="col-3">
                                                    </div>
                                                    <div className="labelValidEmpresa col-3">
                                                        {this.state.Errores.Telefono.length > 0 && (<span>{this.state.Errores.Telefono}</span>)}
                                                    </div>
                                                    <div className="labelValidEmpresa col-3">
                                                        {this.state.Errores.TelefonoDos.length > 0 && (<span>{this.state.Errores.TelefonoDos}</span>)}
                                                    </div>
                                                    <div className="labelValidEmpresa col-3">
                                                        {this.state.Errores.TelefonoTres.length > 0 && (<span>{this.state.Errores.TelefonoTres}</span>)}
                                                    </div>
                                                </div>
                                                

                                                <div className="row form-group col-12 ">
                                                    <label className="col-3">Ubigeo</label>
                                                
                                                <select required className="btn btn-outline-dark dropdown-toggle col-3" aria-haspopup="true" aria-expanded="false" name="region" value={this.state.valueRegion} onChange={this.RegionChange} >{
                                                    this.state.ubigeoReg.map((obj) => {
                                                        return <option key={obj.IdUbigeo} value={obj.CodRegion}>{obj.NombreUbigeo}</option> 
                                                    })
                                                    
                                                }</select>

                                                <select required className="btn btn-outline-secondary dropdown-toggle col-3" aria-haspopup="true" aria-expanded="false" name="provincia" value={this.state.valueProvincia} onChange={this.ProvinciaChange}>{
                                                    this.state.ubigeoProv.map((obj) => {
                                                        return <option key={obj.IdUbigeo} value={obj.CodProvincia}>{obj.NombreUbigeo}</option>
                                                    })
                                                }</select>

                                                <select required className="btn btn-outline-dark dropdown-toggle col-3" aria-haspopup="true" aria-expanded="false"  id="distrito" value={this.state.valueDistrito} name="IdUbigeo" onChange={this.DistritoChange}>{
                                                    this.state.ubigeoDis.map((obj) => {
                                                        return <option key={obj.IdUbigeo} value={obj.IdUbigeo}>{obj.NombreUbigeo}</option>
                                                    })
                                                }</select>
                                                </div>

                                                <div className="row form-group col-12 ">
                                                    <label className="col-3">Nombre Comercial</label>
                                                    <input 
                                                        required
                                                        className="form-control col-9" 
                                                        name="NombreComercial" 
                                                        onChange={this.handleChange} 
                                                        type="text"/>
                                                    <div className="labelValidEmpresa">
                                                        {this.state.Errores.NombreComercial.length > 0 && (<span>{this.state.Errores.NombreComercial}</span>)}
                                                    </div>
                                                </div>
                                                
                                            
                                            <div className="row form-group col-12 ">
                                            <label className="col-3"> Página Web </label>
                                                <input 
                                                    required 
                                                    className="form-control col-9" 
                                                    name="PaginaWeb" 
                                                    onChange={this.handleChange} 
                                                    type="url"/>
                                                    <div className="labelValidEmpresa">
                                                        {this.state.Errores.PaginaWeb.length > 0 && (<span>{this.state.Errores.PaginaWeb}</span>)}
                                                    </div>
                                                </div>
                                                

                                             <div className="row form-group col-12 ">
                                             <label className="col-3">Correo Electrónico </label>
                                                <input name="CorreoElectronico" className="form-control col-3" onChange={this.handleChange} type="email" required/>
                                                <input name="CorreoElectronicoDos" className="form-control col-3" onChange={this.handleChange} type="email" placeholder="Opcional"/>
                                                <input name="CorreoElectronicoTres" className="form-control col-3" onChange={this.handleChange} type="email" placeholder="Opcional" />
                                                
                                                </div>
                                                
                                                <div className="row form-group col-12 ">
                                                    <div className="col-3">
                                                    </div>
                                                    <div className="labelValidEmpresa col-3">
                                                        {this.state.Errores.CorreoElectronico.length > 0 && (<span>{this.state.Errores.CorreoElectronico}</span>)}
                                                    </div>
                                                    <div className="labelValidEmpresa col-3">
                                                        {this.state.Errores.CorreoElectronicoDos.length > 0 && (<span>{this.state.Errores.CorreoElectronicoDos}</span>)}
                                                    </div>
                                                    <div className="labelValidEmpresa col-3">
                                                        {this.state.Errores.CorreoElectronicoTres.length > 0 && (<span>{this.state.Errores.CorreoElectronicoTres}</span>)}
                                                    </div>
                                                </div>

                                            <div className="row form-group col-12 ">
                                                <label className="col-3">Sector </label>
                                                <select required id="Sector" className="btn btn-outline-dark dropdown-toggle col-3" name="Sector" onChange={this.handleChange}  aria-haspopup="true" aria-expanded="false" >
                                                            <option value="Comercial" defaultValue>Comercial</option>
                                                            <option value="Servicios" >Servicios</option>
                                                            <option value="Industrial">Industrial</option>
                                                            <option value="Otros">Otros</option>
                                                        </select>
                                                        <label className="col-3">Fecha Constitución </label>
                                                    <input required name="FechaDeConstitucion" className="form-control col-3" onChange={this.handleChange} type="date"  />
                                                </div>
                                                
                                                <div className="row form-group col-12 ">
                                                    <label className="col-3">Representante Legal </label>
                                                    <input required name="RepresentanteLegal" className="form-control col-9" onChange={this.handleChange} type="text" />
                                                    <div className="labelValidEmpresa">
                                                        {this.state.Errores.RepresentanteLegal.length > 0 && (<span>{this.state.Errores.RepresentanteLegal}</span>)}
                                                    </div>
                                                </div>
                                                
                                            
                      </div>

                      {/* ################################################ LOGO Y FIRMAS #######################################################*/}
                        <div className="tab-pane fade" id="pills-profile" role="tabpanel" aria-labelledby="pills-profile-tab">
                            <div className="tab-pane fade show active" id="pills-home" role="tabpanel" aria-labelledby="pills-home-tab">
                                {/* #### LOGO #### */}
                                <div className="row form-group col-12 ml-1">
                                    <div className="input-group-prepend">
                                        <span className="input-group-text" id="inputGroupFileAddon01">Logo</span>
                                    </div>
                                    <div className="custom-file col-10">
                                        <input 
                                            required 
                                            type="file" 
                                            className="custom-file-input" 
                                            aria-describedby="inputGroupFileAddon01" 
                                            id="logoInput" name="Logo" 
                                            onChange={this.validarExt}>
                                        </input>
                                        <label className="custom-file-label" align="left">Buscar Logo...</label>
                                        <div className="invalid-feedback">Subir una imagen por favor</div>
                                    </div>
                                </div>
                                <div className="row form-group col-12 ">
                                    <div id="visorLogo"></div>
                                </div>
                                {/* #### FIRMA #### */}
                                <div className="input-group col-12">
                                            <div className="input-group-prepend">
                                                <span className="input-group-text" id="inputGroupFileAddon02">Firma</span>
                                            </div>
                                                <div className="custom-file col-10">
                                                    {/*Logo <FileUploader ref="uploader" name="Logo"/>*/}
                                                    <input 
                                                        required 
                                                        type="file" 
                                                        className="custom-file-input" 
                                                        aria-describedby="inputGroupFileAddon02" 
                                                        id="FirmaInput" name="Firma" 
                                                        onChange={this.validarExtFirma}>
                                                    </input>
                                                    <label className="custom-file-label" align="left">Buscar Firma...</label>
                                                    <div className="invalid-feedback">Subir una imagen por favor</div>
                                                    
                                                </div>
                                            </div>
                                            <div className="row form-group col-12 ">
                                                <div id="visorFirma"></div>
                                            </div>

                            </div>
                        </div>
                        {/* ################################################ CONFIGURACIONES #######################################################*/}
                                <div className="tab-pane fade" id="pills-contact" role="tabpanel" aria-labelledby="pills-contact-tab">
                                <div className="tab-pane fade show active" id="pills-home" role="tabpanel" aria-labelledby="pills-home-tab">
                                    {/* Aqui van los permisos que va a tener la empresa (relacionado a las operaciones que van a poder realizar) + Centro de costo (60 y/o 90) + Modulos que puede ver (Menu) + Agentes (Retenedor/Percepcion) + Cantidad Digitos + Impresiones  */}
                                    <div className="row form-group">
                                        <label className="col-3 checkbox-inline"><input type="checkbox"  name="Retenedor" value={this.state.Retenedor} checked={this.state.checkRetenedor} onClick={this.RetenedorChange}/> Agente Retenedor</label>
                                        <label className="col-3 checkbox-inline"><input type="checkbox" name="Percepcion" value={this.state.Percepcion} checked={this.state.checkPercepcion} onClick={this.PercepcionChange}/> Agente Percepcion</label>

                                    </div>
                                   
                                    <div className="row form-group">
                                        <label className="col-xs-2 text-right m-2 ml-3">Tipo Plan Sunat</label>
                                        <select required className="btn btn-outline-dark dropdown-toggle col-xs-2 planSunat" aria-haspopup="true" name="planSunat" value={this.state.IdPlanSunat} onChange={this.PlanChange} >{
                                            this.state.dataP.planesSunat.map((obj) => {
                                            return <option key={obj.IdPlanSunat} value={obj.IdPlanSunat}>{obj.IdPlanSunat + " - "}{obj.Plan}</option> 
                                        })}</select>
                                    </div>
                                
                                </div>
                                </div>
                                <div className="tab-pane fade" id="pills-estado" role="tabpanel" aria-labelledby="pills-estado-tab">Aqui van los permisos para dar check (tipo sicovi)
                                <div className="tab-pane fade show active" id="pills-home" role="tabpanel" aria-labelledby="pills-home-tab">
                                    
                                </div>
                                </div>

                            </div>
                            <div align="center">
                                <a className="btn btn-secondary m-3" href="/empresas">
                                    Volver
                                </a>
                                <button className="btn btn-primary" type="submit">Guardar</button>
                            </div>
                        </form>
                        </div>
                </div>
        </div>
        </div>
        </div>
    )
}

}

export default AddEmpresa