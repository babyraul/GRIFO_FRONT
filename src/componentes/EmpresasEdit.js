import React from 'react';
import "react-moment";
import moment from "moment";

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
        Sector:'',
        FechaDeConstitucion:'',
        RepresentanteLegal:'',
        Estado: '',
        Empresa:{}
    };
      this.handleChange = this.handleChange.bind(this);
      this.getEmpresaById = this.getEmpresaById.bind(this);
      this.editEmpresa = this.editEmpresa.bind(this);
    }
  
    componentDidMount() {
      const IdEmpresa = this.props.match.params.id;
      this.getEmpresaById(IdEmpresa);
    }
  
    getEmpresaById(id) {
      fetch(`/api/empresas/edit/${id}`)
        .then(res => res.json())
        .then(data => {
          console.log(data[0]);
          this.setState({
            IdEmpresa:id,
            Ruc:data[0].Ruc,
            RazonSocial: data[0].RazonSocial,
            Direccion: data[0].Direccion,
            Telefono:data[0].Telefono,
            IdUbigeo:data[0].IdUbigeo,
            NombreComercial:data[0].NombreComercial,
            Logo:data[0].Logo,
            PaginaWeb:data[0].PaginaWeb,
            CorreoElectronico:data[0].CorreoElectronico,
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
              IdUbigeo:this.state.IdUbigeo,
              NombreComercial:this.state.NombreComercial,
              Logo:this.state.Logo,
              PaginaWeb:this.state.PaginaWeb,
              CorreoElectronico:this.state.CorreoElectronico,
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
        //window.location.href = "/empresas";
    }
handleChange(e) {
      const { name, value } = e.target;
      this.setState({
        [name]: value
      });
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