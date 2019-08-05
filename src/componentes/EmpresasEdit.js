import React from 'react';
import "react-moment";
import moment from "moment";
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
      this.traerUbigeoPorRegion=this.traerUbigeoPorRegion.bind(this)
      this.traerUbigeoPorProvincia=this.traerUbigeoPorProvincia.bind(this)
      this.traerUbigeoPorDistrito=this.traerUbigeoPorDistrito.bind(this)
       
      this.handleSubmit = this.handleSubmit.bind(this);
    }
  
    componentDidMount() {
      const IdEmpresa = this.props.match.params.id;
      this.getEmpresaById(IdEmpresa);
    }
  
    getUbigeoById(IdUbigeo){
      fetch('/api/ubigeos/ubigId/'+IdUbigeo).then(res=>res.json())
      .then(async data=>{
        console.log(data[0]) //Obtngo el ubigeo con los codigos de region provincia y distrito - LLamar a la funcion unica de traer por codigos
        
        /*console.log(this.state.valueRegion);
        console.log(this.state.valueProvincia);
        console.log(this.state.valueDistrito);*/
        await Promise.all([
          this.traerUbigeoPorRegion(), //Buscar ppor codigo
          this.traerUbigeoPorProvincia(data[0].CodRegion), //Bien
          this.traerUbigeoPorDistrito(data[0].CodRegion,data[0].CodProvincia)//Buscar ppor codigo
        ])
        this.setState({valueRegion: data[0].CodRegion, valueProvincia: data[0].CodProvincia, IdUbigeo: data[0].IdUbigeo , valueDistrito: data[0].IdUbigeo })
      })
    }

    async traerUbigeoPorRegion(){
      await fetch('/api/ubigeos/ubigRegion').then(res=>res.json())
          .then(data=>{
              this.setState({ubigeoReg: data})
              console.log(this.state.ubigeoReg)
      })
    }
  
    async traerUbigeoPorProvincia(idRegion){
      await fetch('/api/ubigeos/ubigProvincia/'+idRegion).then(res=>res.json())
      .then(data=>{
          this.setState({ubigeoProv: data, valueProvincia: data[0].CodProvincia})
          console.log(data)
    })
  }
  
  async traerUbigeoPorDistrito(idRegion,idProvincia){
    await fetch('/api/ubigeos/ubigDistrito/'+idRegion+'-'+idProvincia).then(res=>res.json())
      .then(data=>{
          this.setState({ubigeoDis: data, valueDistrito: data[0].IdUbigeo, IdUbigeo: data[0].IdUbigeo})
          console.log(data)
    })
  }

  RegionChange(event){
    //console.log(`Region ${event.target.value}`);
    this.setState({valueRegion: event.target.value })
    this.traerUbigeoPorProvincia(event.target.value);
    this.traerUbigeoPorDistrito(event.target.value,this.state.ubigeoProv[0].CodProvincia);
}
ProvinciaChange(event){
    //console.log(`Provincia ${event.target.value}`);
    this.setState({valueProvincia: event.target.value })
    this.traerUbigeoPorDistrito(this.state.valueRegion, event.target.value );
}
DistritoChange(event){
  //console.log(`Provincia ${event.target.value}`);
  this.setState({IdUbigeo: event.target.value,valueDistrito: event.target.value })
}
    getEmpresaById(id) {
      
      fetch(`/api/empresas/edit/${id}`)
        .then(res => res.json())
        .then(data => {
          console.log(data[0]);
          this.getUbigeoById(data[0].IdUbigeo);
          
          this.setState({
            IdEmpresa:id,
            Ruc:data[0].Ruc,
            RazonSocial: data[0].RazonSocial,
            Direccion: data[0].Direccion,
            Telefono:data[0].Telefono,
            NombreComercial:data[0].NombreComercial,
            Logo:data[0].Logo,
            PaginaWeb:data[0].PaginaWeb,
            CorreoElectronico:data[0].CorreoElectronico,
            CorreoElectronicoDos:data[0].CorreoElectronicoDos,
            CorreoElectronicoTres:data[0].CorreoElectronicoTres,
            Sector:data[0].Sector,
            FechaDeConstitucion:this.fecha(data[0].FechaDeConstitucion),
            RepresentanteLegal:data[0].RepresentanteLegal,
            Estado: data[0].Estado
          });
        });

    }
  
    editEmpresa(e){
        fetch(`/api/empresas/${this.state.IdEmpresa}`,{
            method:'PUT',
            body: JSON.stringify({
              Ruc:this.state.Ruc,
              RazonSocial: this.state.RazonSocial,
              Direccion: this.state.Direccion,
              Telefono:this.state.Telefono,
              IdUbigeo:this.state.IdUbigeo, //Debo enviar el idDistrito
              NombreComercial:this.state.NombreComercial,
              Logo:this.state.Logo,
              PaginaWeb:this.state.PaginaWeb,
              CorreoElectronico:this.state.CorreoElectronico,
              CorreoElectronicoDos:this.state.CorreoElectronicoDos,
              CorreoElectronicoTres:this.state.CorreoElectronicoTres,
              Sector:this.state.Sector,
              FechaDeConstitucion:this.state.FechaDeConstitucion,
              RepresentanteLegal:this.state.RepresentanteLegal,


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
        window.location.href = "/empresas";
    }
handleChange(event){
    const {name,value}= event.target
    this.setState({
        [name]:value
    })

}
handleSubmit(e) {
  alert('Tu país es: ' + this.state.value);
  e.preventDefault();
}
    fecha(FechaDeConstitucion){
        return moment(FechaDeConstitucion).format('YYYY-MM-DD')
      }
  
    render() {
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