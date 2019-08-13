import React from 'react';
import "react-moment";
import moment from "moment";
import PageLoading from './PageLoading.js';
//Falta que se muestre el ubigeo guardado anteriormente ni bien se carga la pestaña editar empresa
class EmpresasEdit extends React.Component {
    constructor() {
      super();
      this.state={
        IdEmpresa:'',
        Ruc:'',
        RazonSocial: '',
        Direccion: '',
        Telefono:'',
        TelefonoDos:'',
        TelefonoTres:"",
        IdUbigeo:'',
        NombreComercial:'',
        Logo:'',
        PaginaWeb:'',
        CorreoElectronico:'',
        CorreoElectronicoDos:'',
        CorreoElectronicoTres:"",
        Sector:'',
        FechaDeConstitucion:'',
        RepresentanteLegal:'',
        Firma:'',
        data: {
          ubigeos:[]
        },
        ubigeoReg:[],
        ubigeoProv:[],
        ubigeoDis:[],
        valueRegion:null,
        valueProvincia:null,
        valueDistrito:null
    };
      this.handleChange = this.handleChange.bind(this);
      this.getEmpresaById = this.getEmpresaById.bind(this);
      this.editEmpresa = this.editEmpresa.bind(this);
      this.getUbigeoById = this.getUbigeoById.bind(this);
      this.handleChange=this.handleChange.bind(this)
      this.RegionChange=this.RegionChange.bind(this)
      this.ProvinciaChange=this.ProvinciaChange.bind(this)
      this.DistritoChange=this.DistritoChange.bind(this)
      this.traerUbigeoPorProvincia=this.traerUbigeoPorProvincia.bind(this)
      this.traerUbigeoPorDistrito=this.traerUbigeoPorDistrito.bind(this)
       
      this.handleSubmit = this.handleSubmit.bind(this);
    }
  
    componentDidMount = () => {
      const IdEmpresa = this.props.match.params.id;
      this.getEmpresaById(IdEmpresa);
    }

  getEmpresaById = (id) => {
      fetch(`/api/empresas/edit/${id}`)
        .then(res => res.json())
        .then(data => {
          //console.log(data[0]);
          this.getUbigeo(data[0].IdUbigeo);
          
          this.setState({
            IdEmpresa:id,
            Ruc:data[0].Ruc,
            RazonSocial: data[0].RazonSocial,
            Direccion: data[0].Direccion,
            Telefono:data[0].Telefono,
            TelefonoDos:data[0].TelefonoDos,
            TelefonoTres:data[0].TelefonoTres,
            NombreComercial:data[0].NombreComercial,
            Logo:data[0].Logo,
            PaginaWeb:data[0].PaginaWeb,
            CorreoElectronico:data[0].CorreoElectronico,
            CorreoElectronicoDos:data[0].CorreoElectronicoDos,
            CorreoElectronicoTres:data[0].CorreoElectronicoTres,
            Sector:data[0].Sector,
            FechaDeConstitucion:this.fecha(data[0].FechaDeConstitucion),
            RepresentanteLegal:data[0].RepresentanteLegal,
            Estado: data[0].Estado,
            Firma: data[0].Firma
          });
        });
    }

    getUbigeo = async (IdUbigeo) => {
      this.setState({loading:true, error:null})
      try {
          const response = await fetch('/api/ubigeos/ubigRegion');
          const data = await response.json();
          console.log(data.ubigeos[(IdUbigeo-1)].CodRegion)
          console.log(data.ubigeos[(IdUbigeo-1)].CodProvincia)
          console.log(data.ubigeos[(IdUbigeo-1)].CodDistrito)

          this.setState({
              loading: false,
              data: data,
              valueRegion: data.ubigeos[IdUbigeo - 1].CodRegion, 
              valueProvincia: data.ubigeos[IdUbigeo - 1].CodProvincia, 
              valueDistrito: data.ubigeos[IdUbigeo - 1].IdUbigeo,
              IdUbigeo: data.ubigeos[IdUbigeo - 1].IdUbigeo
              
          })
          
          await Promise.all([
              this.getUbigeoById(),
         ])
      }catch(error){
          this.setState({loading: false, error: error})
      }
  }

    getUbigeoById = async () => { //Filtros
      
      this.state.ubigeoReg = this.state.data.ubigeos.filter((ubigeoR) => {
        return ubigeoR.CodProvincia === '00' && ubigeoR.CodDistrito === '00'
    })
    console.log(this.state.ubigeoReg);

    this.state.ubigeoProv = this.state.data.ubigeos.filter((ubigeoP) => {
      return ubigeoP.CodRegion === this.state.valueRegion && ubigeoP.CodProvincia !== '00' && ubigeoP.CodDistrito === '00'
    })
    console.log(this.state.ubigeoProv);

    this.state.ubigeoDis = this.state.data.ubigeos.filter((ubigeoD) => {
      return ubigeoD.CodRegion ===  this.state.valueRegion && ubigeoD.CodProvincia === this.state.valueProvincia && (ubigeoD.Ubigeo !== null)
  })
  this.setState({valueProvincia: this.state.valueProvincia, valueDistrito: this.state.valueDistrito, IdUbigeo: this.state.IdUbigeo})

    }
     traerUbigeoPorProvincia = async(idRegion) =>{
      this.state.ubigeoProv = this.state.data.ubigeos.filter((ubigeoP) => {
        return ubigeoP.CodRegion === idRegion && ubigeoP.CodProvincia !== '00' && ubigeoP.CodDistrito === '00'
    })
    this.setState({valueProvincia: this.state.ubigeoProv[0].CodProvincia})
  }
  
   traerUbigeoPorDistrito = async(idRegion,idProvincia) =>{
    this.state.ubigeoDis = this.state.data.ubigeos.filter((ubigeoD) => {
      return ubigeoD.CodRegion ===  idRegion && ubigeoD.CodProvincia === idProvincia && (ubigeoD.Ubigeo !== null)
  })
  this.setState({valueDistrito: this.state.ubigeoDis[0].CodDistrito, IdUbigeo: this.state.ubigeoDis[0].IdUbigeo})

  }

  RegionChange = (event)=>{
    console.log(`Region ${event.target.value}`);
    this.setState({valueRegion: event.target.value })
    this.traerUbigeoPorProvincia(event.target.value);
    this.traerUbigeoPorDistrito(event.target.value,this.state.ubigeoProv[0].CodProvincia);
}
ProvinciaChange = (event) =>{
    console.log(`Provincia ${event.target.value}`);
    this.setState({valueProvincia: event.target.value })
    this.traerUbigeoPorDistrito(this.state.valueRegion, event.target.value );
}
DistritoChange = (event)=>{
  console.log(`Distrito ${event.target.value}`);
  this.setState({IdUbigeo: event.target.value,valueDistrito: event.target.value })
}
    
  
    editEmpresa = (e)=>{
        fetch(`/api/empresas/${this.state.IdEmpresa}`,{
            method:'PUT',
            body: JSON.stringify({
              Ruc:this.state.Ruc,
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
              Firma:this.state.Firma

            }),
            headers: {
              'Accept': 'application/json',
              'Content-Type': 'application/json'
            }
        })
        .then(res => res.json())
        .then(data => console.log(data))
        .catch(err => console.log(err))
        
        e.preventDefault()
        console.log(this.state)
        this.props.history.push('/empresas');
    }
handleChange = (event)=>{
    const {name,value}= event.target
    this.setState({
        [name]:value
    })

}
handleSubmit = (e) => {
  alert('Tu país es: ' + this.state.value);
  e.preventDefault();
}
fecha = (FechaDeConstitucion) =>{
  return moment(FechaDeConstitucion).format('YYYY-MM-DD')
}
  
    render =() => {
      if(this.state.loading === true){
        return <PageLoading/>;
    }

    
    if(this.state.data.error){
        return `Error: ${this.state.error.message}`;
    }
      return (
        <div>
          <div className="container">
            <div className="row">
              <div className="col s12">
                <div className="card">
                  <div className="card-content">
                    <form onSubmit={this.editEmpresa}>
                      <div className="row">
                        <div className="col s10">
                          <input
                            name="Ruc"
                            type="text"
                            value={this.state.Ruc}
                            onChange={this.handleChange}
                            placeholder="Ruc"
                            autoFocus
                          />
                        </div>
                      </div>
                      <div className="row">
                        <div className="col s10">
                          <input
                            name="RazonSocial"
                            onChange={this.handleChange}
                            type="text"
                            value={this.state.RazonSocial}
                            placeholder="Razon Social"
                          />
                        </div>
                      </div>
                      <div className="row">
                        <div className="col s10">
                          <input
                            name="Direccion"
                            onChange={this.handleChange}
                            type="text"
                            value={this.state.Direccion}
                            placeholder="Dirección"
                          />
                        </div>
                      </div>
                      <div className="row">
                        <div className="col s10">
                          <input
                            name="Telefono"
                            onChange={this.handleChange}
                            type="text"
                            value={this.state.Telefono}
                            placeholder="Teléfono"
                          />
                        </div>
                      </div>
                      <div className="row">
                        <div className="col s10">
                          <input
                            name="TelefonoDos"
                            onChange={this.handleChange}
                            type="text"
                            value={this.state.TelefonoDos}
                            placeholder="Teléfono Dos"
                          />
                        </div>
                      </div>
                      <div className="row">
                        <div className="col s10">
                          <input
                            name="TelefonoTres"
                            onChange={this.handleChange}
                            type="text"
                            value={this.state.TelefonoTres}
                            placeholder="Teléfono Tres"
                          />
                        </div>
                      </div>
                      <div className="row">
                                <div className="col s6">
                                <select name="region" onChange={this.RegionChange} value={this.state.valueRegion }>{
                                    this.state.ubigeoReg.map((obj) => {
                                      
                                        return <option key={obj.IdUbigeo} value={obj.CodRegion}>{obj.NombreUbigeo}</option> 
                                    })
                                    
                                }</select>

                                <select name="provincia" value={this.state.valueProvincia} onChange={this.ProvinciaChange } >{
                                    this.state.ubigeoProv.map((obj) => {
                                        return <option key={obj.IdUbigeo} value={obj.CodProvincia}> {obj.NombreUbigeo} </option>
                                    })
                                }</select>

                                <select name="IdUbigeo" value={this.state.valueDistrito} onChange={this.DistritoChange}>{
                                    this.state.ubigeoDis.map((obj) => {
                                        return <option key={obj.IdUbigeo} value={obj.IdUbigeo}>{obj.NombreUbigeo}</option>
                                    })
                                }</select>
                                </div>
                            </div>
                      <div className="row">
                        <div className="col s10">
                          <input
                            name="NombreComercial"
                            onChange={this.handleChange}
                            type="text"
                            value={this.state.NombreComercial}
                            placeholder="Nombre Comercial"
                          />
                        </div>
                      </div>
                      <div className="row">
                        <div className="col s10">
                          <input
                            name="Logo"
                            onChange={this.handleChange}
                            type="text"
                            value={this.state.Logo}
                            placeholder="Logo"
                          />
                        </div>
                      </div>
                      <div className="row">
                        <div className="col s10">
                          <input
                            name="PaginaWeb"
                            onChange={this.handleChange}
                            type="text"
                            value={this.state.PaginaWeb}
                            placeholder="Página Web"
                          />
                        </div>
                      </div>
                      <div className="row">
                        <div className="col s10">
                          <input
                            name="CorreoElectronico"
                            onChange={this.handleChange}
                            type="email"
                            value={this.state.CorreoElectronico}
                            placeholder="Correo Electrónico"
                          />
                        </div>
                      </div>
                      <div className="row">
                        <div className="col s10">
                          <input
                            name="CorreoElectronicoDos"
                            onChange={this.handleChange}
                            type="email"
                            value={this.state.CorreoElectronicoDos}
                            placeholder="Correo Electrónico Dos"
                          />
                        </div>
                      </div>
                      <div className="row">
                        <div className="col s10">
                          <input
                            name="CorreoElectronicoTres"
                            onChange={this.handleChange}
                            type="email"
                            value={this.state.CorreoElectronicoTres}
                            placeholder="Correo Electrónico Tres"
                          />
                        </div>
                      </div>
                      <div className="row">
                        <div className="col s10">
                          <input
                            name="Sector"
                            onChange={this.handleChange}
                            type="text"
                            value={this.state.Sector}
                            placeholder="Sector"
                          />
                        </div>
                      </div>
                      <div className="row">
                        <div className="col s12">
                            <input
                                name="FechaDeConstitucion"
                                onChange={this.handleChange}
                                type="date"
                                value={this.state.FechaDeConstitucion}/>
                            </div>
                        </div>
                      <div className="row">
                        <div className="col s10">
                          <input
                            name="RepresentanteLegal"
                            onChange={this.handleChange}
                            type="text"
                            value={this.state.RepresentanteLegal}
                            placeholder="Representante Legal"
                          />
                        </div>
                      </div>
                      <div className="row">
                        <div className="col s10">
                          <input
                            name="Firma"
                            onChange={this.handleChange}
                            type="text"
                            value={this.state.Firma}
                            placeholder="Firma"
                          />
                        </div>
                      </div>
                      <button className="btn btn-success" type="submit">
                        Guardar
                      </button>
                      <a className="btn btn-secondary" href="/empresas">
                        Cancelar
                      </a>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }
  }
  

export default EmpresasEdit;