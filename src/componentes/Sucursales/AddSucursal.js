import React from "react";
import "react-moment";

class AddSucursal extends React.Component {
  constructor() {
    super();
    this.state = {
      IdEmpresa: "",
      IdEmpleado: "",
      Nombre: "",
      IdUbigeo: "",
      Direccion: "",
      Telefono: "",
      Celular: "",
      CorreoElectronico: "",
      Codigo:"",
      Errores: {
        Nombre: "",
        Telefono: "",
        Celular: "",
        CorreoElectronico: ""
      },
      data: {
        ubigeos: []
      },
      dataEmpleados:{
        empleados:[]
      },
      dataEmpresas:{
        empresas:[]
      },
      empleadosPorEmpresa:[],
      ubigeoReg: [],
      ubigeoProv: [],
      ubigeoDis: [],
      valueRegion: "01",
      valueProvincia: "01",
      valueDistrito: "01"
    };
    this.getUbigeo = this.getUbigeo.bind(this);
    this.getEmpleados=this.getEmpleados.bind(this)
    this.getEmpresas = this.getEmpresas.bind(this);
    this.handleChange = this.handleChange.bind(this);
    this.RegionChange = this.RegionChange.bind(this);
    this.newSucursal = this.newSucursal.bind(this);
    this.ProvinciaChange = this.ProvinciaChange.bind(this);
    this.DistritoChange = this.DistritoChange.bind(this);
    this.traerEmpleadoPorEmpresa=this.traerEmpleadoPorEmpresa.bind(this)
    this.traerUbigeoPorRegion=this.traerUbigeoPorRegion.bind(this)
    this.traerUbigeoPorProvincia=this.traerUbigeoPorProvincia.bind(this)
    this.traerUbigeoPorDistrito=this.traerUbigeoPorDistrito.bind(this)

  }

    componentDidMount = () =>{
      this.getEmpresas();
      this.getEmpleados();
      this.getUbigeo();
    }

    getEmpresas = async () =>{
      this.setState({loading:true, error:null})
      try {
          const response = await fetch('/api/empresas');
          const data = await response.json();
          this.setState({
              loading: false,
              dataEmpresas: data
          })
      }catch(error){
          this.setState({loading: false, error: error})
      }
      //console.log(this.state.dataEmpresas)
    }

    getEmpleados = async () =>{
      this.setState({loading:true, error:null})
      try {
          const response = await fetch('/api/empleados');
          const data = await response.json();
          this.setState({
              loading: false,
              dataEmpleados: data
          })
      }catch(error){
          this.setState({loading: false, error: error})
      }
      //console.log(this.state.dataEmpleados)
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

    newSucursal(e){
        fetch("/api/empleados/add", {
            method: "POST",
            body: JSON.stringify(this.state),
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json"
            }
          })
            .then(res => res.json())
            .then(data => console.log(data))
            .catch(err => console.log(err));
            this.props.history.push('/sucursales')

        e.preventDefault();
    }
    
    traerUbigeoPorRegion = () =>{

        this.state.ubigeoReg = this.state.data.ubigeos.filter((ubigeoR) => {
            return ubigeoR.CodProvincia === '00' && ubigeoR.CodDistrito === '00'
        })
        /*this.setState({
          ubigeoReg:this.state.data.ubigeos.filter((ubigeoR) => {
            return ubigeoR.CodProvincia === '00' && ubigeoR.CodDistrito === '00'
          })
        })*/
        //console.log(this.state.ubigeoReg)
    
    }

    traerUbigeoPorProvincia = (idRegion) =>{

        this.state.ubigeoProv = this.state.data.ubigeos.filter((ubigeoP) => {
            return ubigeoP.CodRegion === idRegion && ubigeoP.CodProvincia != '00' && ubigeoP.CodDistrito === '00'
        })
        /*this.setState({
          ubigeoProv:this.state.data.ubigeos.filter((ubigeoP) => {
            return ubigeoP.CodRegion === idRegion && ubigeoP.CodProvincia != '00' && ubigeoP.CodDistrito === '00'
          })
        })*/

        this.setState({valueProvincia: this.state.ubigeoProv[0].CodProvincia})
        //console.log(this.state.ubigeoProv)
    }
    
    traerUbigeoPorDistrito = (idRegion,idProvincia) => {

        this.state.ubigeoDis = this.state.data.ubigeos.filter((ubigeoD) => {
            return ubigeoD.CodRegion ===  idRegion && ubigeoD.CodProvincia === idProvincia && (ubigeoD.Ubigeo != null)
        })
        /*this.setState({
          ubigeoDis:this.state.data.ubigeos.filter((ubigeoD) => {
            return ubigeoD.CodRegion ===  idRegion && ubigeoD.CodProvincia === idProvincia && (ubigeoD.Ubigeo != null)
          })
        })*/

        this.setState({valueDistrito: this.state.ubigeoDis[0].IdUbigeo, IdUbigeo: this.state.ubigeoDis[0].IdUbigeo})
    
    }

    traerEmpleadoPorEmpresa(IdEmpresa){
      //console.log(IdEmpresa)
      this.state.empleadosPorEmpresa = this.state.dataEmpleados.empleados.filter((empleadosP) => {
        return empleadosP.IdEmpresa == IdEmpresa
        
      })
      //console.log(this.state.empleadosPorEmpresa)
    }
    
    handleChange(e) {
      e.preventDefault();
      const { name, value } = e.target;
      this.setState({
        [name]: value
      })
    }

    EmpleadoChange = (e) => {

      this.setState({IdEmpleado: e.target.value })
      //console.log(e.target.value);
    }
  
    EmpresaChange = (e) => {
      this.setState({IdEmpresa: e.target.value })
      //console.log(e.target.value);
      this.traerEmpleadoPorEmpresa(e.target.value)
    }

  render() {
    return (
      <React.Fragment>
        <div className="container">
          <div className="row">
            <div className="card bg-light">
              <div className=" bg-dark text-white text-center card-header">Nueva Sede</div>
                <div className="card-content">
                  <form onSubmit={this.newSucursal}>
                    <div className="row">
                      <div className="col">
                        <label>Empresa</label>
                        <select required className="btn btn-outline-dark dropdown-toggle col-xs-2" aria-haspopup="true" name="empresa" value={this.state.IdEmpresa} onChange={this.EmpresaChange} >
                          {this.state.dataEmpresas.empresas.map((empresa) => {
                          return <option key={empresa.ID} value={empresa.ID}>{empresa.NombreComercial}</option> 
                          })}
                        </select>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col">
                        <label>Responsable</label>
                        <select required className="btn btn-outline-dark dropdown-toggle col-xs-2" aria-haspopup="true" name="empleado" value={this.state.IdEmpleado} onChange={this.EmpleadoChange} >
                          {this.state.empleadosPorEmpresa.map((empleado) => {
                          return <option key={empleado.IdEmpleado} value={empleado.IdEmpleado}>{empleado.Nombres} {empleado.Apellidos}</option> 
                          })}
                        </select>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col">
                        <label>Departamento</label>
                        <select required className="btn btn-outline-dark dropdown-toggle col-3" aria-haspopup="true" aria-expanded="false" name="region" value={this.state.valueRegion} onChange={this.RegionChange} >
                          {this.state.ubigeoReg.map((obj) => {
                              return <option key={obj.IdUbigeo} value={obj.CodRegion}>{obj.NombreUbigeo}</option> 
                          })}
                        </select>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col">
                        <label>Ciudad</label>
                        <select required className="btn btn-outline-secondary dropdown-toggle col-3" aria-haspopup="true" aria-expanded="false" name="provincia" value={this.state.valueProvincia} onChange={this.ProvinciaChange}>
                          {this.state.ubigeoProv.map((obj) => {
                            return <option key={obj.IdUbigeo} value={obj.CodProvincia}>{obj.NombreUbigeo}</option>
                          })}
                        </select>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col">
                        <label>Distrito</label>
                        <select required className="btn btn-outline-dark dropdown-toggle col-3" aria-haspopup="true" aria-expanded="false"  id="distrito" value={this.state.valueDistrito} name="IdUbigeo" onChange={this.DistritoChange}>
                          {this.state.ubigeoDis.map((obj) => {
                            return <option key={obj.IdUbigeo} value={obj.IdUbigeo}>{obj.NombreUbigeo}</option>
                          })}
                        </select>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col">
                        <label>Nombre Localidad</label>
                        <input
                          className="inputEmpleado mr-4"
                          name="Nombre"
                          onChange={this.handleChange}
                          type="text"
                          value={this.state.Nombre}
                          placeholder="Nombre..."
                          required
                        />
                      </div>
                    </div>
                    <div className="row">
                      <div className="col">
                        <label>Dirección</label>
                        <input
                          className="inputEmpleado mr-4"
                          name="Direccion"
                          onChange={this.handleChange}
                          type="text"
                          value={this.state.Direccion}
                          placeholder="Dirección..."
                          required
                        />
                      </div>
                    </div>
                    <div className="row">
                      <div className="col">
                        <label>Código Establecimiento</label>
                        <input
                          className="inputEmpleado mr-4"
                          name="Codigo"
                          onChange={this.handleChange}
                          type="text"
                          value={this.state.Codigo}
                          placeholder="Codigo..."
                          required
                        />
                      </div>
                    </div>
                  </form>
                </div>
            </div>
          </div>
        </div>
      </React.Fragment>
    )
  }
}

export default AddSucursal;
