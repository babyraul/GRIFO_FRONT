import React from 'react';
import SelectSearch from "react-select-search";
import "../../pages/styles/SelectSearch.css";
import Notify from '../Notify';
import Modal from "../../componentes/Modal.js";
import RegistroVentaList from "./RegistrosVenta.js"
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from "match-sorter";

class GuiaRemision extends React.Component{

    constructor(){
        super()
        this.state={
            dataSucursal:[],
            dataMotivos: {
                Motivos: []
            },
            IdEmpresa:"",
            Ruc:"",
            RazonSocial:"",
            Sucursal:"",
            Direccion:"",
            FechaDeEmision: "",
            FechaDeInicioDeTraslado: "",
            IdMotivoDeTraslado:1,
            DescripcionMotivoTraslado:"",
            TipoDocDestinatario:"RUC",
            NumeroDocDestinatario:"",
            RazonSocialDestinatario:"",
            destinatarioDisabled:false,
            IdTransportista:null,
            IdCoTransportista:null,
            HabilitarCoPiloto:false,
            Serie:'',
            NumeroComprobante:'',
            UbigeoSalida: "",
            RegionSalida: "",
            ProvinciaSalida: "",
            DistritoSalida: "",
            dataUbigeos: {
                results: []
            },
            dataregSalida: [],
            dataprovSalida: [],
            datadistSalida: [],

            UbigeoLlegada: "",
            RegionLlegada: "",
            ProvinciaLlegada: "",
            DistritoLlegada: "",
            dataregLlegada: [],
            dataprovLlegada: [],
            datadistLlegada: [],

            dataVehiculos: {
                Vehiculos:[]
            },
            dataTransportistas: {
                Transportistas:[]
            },
            dataCoTransportistas:[],

            statusModal:false,
            ventas: [],
            Venta: [],
            DetallesVenta: [],
            IdRegistroVentas: null,
            Mes: null,
            Year: null,
        }
        this.handleOpenModal = this.handleOpenModal.bind(this)
        this.handleOnCloseModal = this.handleOnCloseModal.bind(this)
        this.gerRegistrosVentaPorTurnos = this.gerRegistrosVentaPorTurnos.bind(this)
        this.obtenerRV = this.obtenerRV.bind(this)
    }

    componentDidMount() {
        const Fecha = new Date();
        this.setState({
            Mes: Fecha.getMonth(),
            Year: Fecha.getFullYear()
        });
        this.getInfoSucursal();
        this.gerRegistrosVentaPorTurnos(Fecha.getMonth(), Fecha.getFullYear());
        this.getCorrelativo(); 
        this.getMotivosDeTraslado();
        this.listaUbigeos();
        this.getVehiculos();
        this.getTransportistas();
        //setInterval(this.listaClientes,5000);
    }
    obtenerRV = (IdRegistroVentas) => {
        console.log(IdRegistroVentas)
        this.handleOnCloseModal()
        this.ObtenerVenta(IdRegistroVentas)
        this.ObtenerDetalleVenta(IdRegistroVentas)
    }

    ObtenerVenta = async(IdRegistroVentas) => {
        await fetch(`/api/ventas/get/${IdRegistroVentas}`)
            .then(response => response.json())
            .then(Venta =>{
                    this.setState({
                    Venta: Venta.respuesta[0],
                    TipoDocDestinatario:Venta.respuesta[0],
                    NumeroDocDestinatario: Venta.respuesta[0].NroTipoDocumento,
                    RazonSocialDestinatario:Venta.respuesta[0].RazonSocial,
                    isLoading: false,
                    destinatarioDisabled:true,
                    SerieRV: Venta.respuesta[0].Serie,
                    NumeroComprobanteRV: Venta.respuesta[0].NumeroComprobante
                    })
                    
                    }
            )
            .catch(error => this.setState({ error, isLoading: false }));    
        }

        ObtenerDetalleVenta = async(IdRegistroVentas) => {
            fetch(`/api/ventas/detalles/${IdRegistroVentas}`)
            .then(response => response.json())
            .then(DetallesVenta =>{
                this.setState({
                DetallesVenta: DetallesVenta.respuesta,
                isLoading: false
                })
                console.log(DetallesVenta)
            }
            )
            .catch(error => this.setState({ error, isLoading: false }));

        }

     handleMonthPickerChange = async(maskedValue, selectedYear, selectedMonth) => {
        this.setState({
          Year: selectedYear,
          Mes: selectedMonth
        });
        console.log(selectedYear, selectedMonth)
        await this.gerRegistrosVentaPorTurnos(selectedMonth, selectedYear);
      }

    gerRegistrosVentaPorTurnos = async(Mes,Year) => {
        await fetch(`/api/ventas/lista/${Mes + 1}/${Year}`)
      .then(response => response.json())
      .then(ventas =>  {
        this.setState({ 
            ventas: ventas.respuesta, 
            isLoading: false 
        })
        console.log(ventas)
        }
      )
      .catch(error => this.setState({ error, isLoading: false }));
    }

    getCorrelativo = async() => {
        this.setState({loading:true, error:null})
        try {
            const response = await fetch('/api/guiaRemision/Correlativo');
            const data = await response.json();
            // console.log(data)
            this.setState({
                loading: false,
                Serie: data.Correlativo[0].Serie,
                NumeroComprobante: data.Correlativo[0]._NumeroComprobante,
            })
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    getVehiculos = async() =>{
        this.setState({loading:true, error:null})
        try {
            const response = await fetch('/api/vehiculos/');
            const data = await response.json();
            this.setState({
                loading: false,
                dataVehiculos: data
            })
            // console.log(data)
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    getTransportistas = async () =>{
        this.setState({loading:true, error:null})
        try {
            const response = await fetch('/api/transportistas/');
            const data = await response.json();
            this.setState({
                loading: false,
                dataTransportistas: data
            })
            // console.log(data)
        }catch(error){
            this.setState({loading: false, error: error})
        }
    }

    getMotivosDeTraslado = async() => {
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/guiaRemision/MotivosDeTraslado`);
            const data = await response.json();
            // console.log(data)
            this.setState({
                dataMotivos: data,
            });
            // console.log(data)
        } catch (error) {
            this.setState({
                error: error,
            });
        }
    }

    getInfoSucursal = async() => {
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/guiaRemision/InfoEmpresa`);
            const data = await response.json();
            this.setState({
                loading: false,
                dataSucursal: data,
                Ruc: data[0].Ruc,
                RazonSocial: data[0].RazonSocial,
                Sucursal:data[0].Nombre,
                Direccion: data[0].Direccion,
                IdEmpresa:data[0].IdEmpresa
            });
            // console.log(this.state.dataSucursal[0])
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    }

    listaUbigeos = async () => {
        this.setState({ loading: true, error: null });
        try {
            const response = await fetch(`/api/clientes/ubigeos/`);
            const data = await response.json();
            this.setState({
                loading: false,
                dataUbigeos: data,
            });
            const dataR = await this.state.dataUbigeos.results.filter((item) => {
                return item.CodProvincia === "00"
            });
            this.setState({
                dataregSalida: dataR,
                dataregLlegada:dataR
            });

        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    };
    handleChangeRegionSalida = (e) => {
        const dataP = this.state.dataUbigeos.results.filter((item) => {
            return item.CodRegion === e.target.value && item.CodDistrito === "00" && item.CodProvincia != "00"
        });
        // console.log(dataP);
        this.setState({
            dataprovSalida: dataP,
            UbigeoSalida: e.target.value,
            RegionSalida: e.target.value,
            ProvinciaSalida: null,
            datadistSalida: [],
        });
        //console.log(this.state);
    };
    handleChangeProvinciaSalida = (e) => {
        const dataD = this.state.dataUbigeos.results.filter((item) => {
            return item.CodRegion === this.state.RegionSalida && item.CodProvincia === e.target.value && item.CodDistrito != "00"
        });
        this.setState({
            datadistSalida: dataD,
            UbigeoSalida: `${this.state.RegionSalida}${e.target.value}`,
            ProvinciaSalida: e.target.value,
            DistritoSalida: null,
        });
    };
    handleChangeDistritoSalida = (e) => {
        this.setState({
                [e.target.name]: e.target.value,
                UbigeoSalida: `${this.state.RegionSalida}${this.state.ProvinciaSalida}${e.target.value}`,
        });
    };
    handleChangeRegionLlegada = (e) => {
        const dataP = this.state.dataUbigeos.results.filter((item) => {
            return item.CodRegion === e.target.value && item.CodDistrito === "00" && item.CodProvincia != "00"
        });
        // console.log(dataP);
        this.setState({
            dataprovLlegada: dataP,
            UbigeoLlegada: e.target.value,
            RegionLlegada: e.target.value,
            ProvinciaLlegada: null,
            datadistLlegada: [],
        });
        //console.log(this.state);
    };
    handleChangeProvinciaLlegada = (e) => {
        const dataD = this.state.dataUbigeos.results.filter((item) => {
            return item.CodRegion === this.state.RegionLlegada && item.CodProvincia === e.target.value && item.CodDistrito != "00"
        });
        this.setState({
            datadistLlegada: dataD,
            UbigeoLlegada: `${this.state.RegionLlegada}${e.target.value}`,
            ProvinciaLlegada: e.target.value,
            DistritoLlegada: null,
        });
    };
    handleChangeDistritoLlegada = (e) => {
        this.setState({
                [e.target.name]: e.target.value,
                UbigeoLlegada: `${this.state.RegionLlegada}${this.state.ProvinciaLlegada}${e.target.value}`,
        });
        // console.log(this.state.UbigeoLlegada)
    };

    handleChangeUnicos = (e) => {
        this.setState({
            [e.target.name]: e.target.value,
        });
        // console.log(e.target.name, e.target.value)
    };

    handleVehiculoChange(e){
        //console.log(e.value) 
        this.state.IdVehiculo = e.value 
        // console.log("IdVehiculo ", e.value)
    }

    ListaVehiculos = (Vehiculos) =>{
        return Vehiculos.map(Vehiculo => {
            //console.log(producto)
            return { name: Vehiculo.Modelo.concat(', ',Vehiculo.Placa), value: Vehiculo.IdVehiculo };
        });
    }

    handleTransportistaChange(e){
        //console.log(e.value) 
        this.state.IdTransportista = e.value 
        this.setState({
            HabilitarCoPiloto: false
        })
        // console.log("IdTransportista ", e.value)
    }

    handleCoTransportistaChange(e){
        //console.log(e.value) 
        this.state.IdCoTransportista = e.value 
        // console.log("IdCoTransportista ", e.value)
    }

    ListaTransportistas = (Transportistas) =>{
        return Transportistas.map(Transportista => {
            //console.log(producto)
            return { name: Transportista.Empleado, value: Transportista.IdTransportista };
        });
    }

    handleChangeCheckBox = (e) => {
        const coTransportistas = this.state.dataTransportistas.Transportistas.filter(coTransportista => {
            return coTransportista.IdTransportista != this.state.IdTransportista
        })

        if(this.state.HabilitarCoPiloto == false){
            // Aqui debe ir la llamada a crear la nueva lista sin el id del transportista seleccionado
            if(this.state.IdTransportista != null){
                if(coTransportistas.length > 0 ){
                    this.setState({ 
                        HabilitarCoPiloto:true,
                        dataCoTransportistas:coTransportistas
                    })
                }else {
                    return Notify("Registre otro Transportista", "warning", 1500);
                }
            } else {
                return Notify("Primero seleccione un Transportista", "warning", 1500);
            }
            // console.log(coTransportistas)
          } else {
            this.setState({ 
                HabilitarCoPiloto:false,
                dataCoTransportistas:[],
                IdCoTransportista: null
            })
            // Aqui debemos poner la lista a cero. incluyendo el IdCopiloto
          }
    }

    handleOpenModal(){
        this.setState({
            statusModal: true
        });
    }

    handleOnCloseModal() {
        this.setState({
          statusModal: false
        });
    }

    newGuíaRemisión = () => {

    }

    render(){
        return(
            <React.Fragment>
                <div className="container text-right">
                    <div className="row justify-content-md-center">
                        <div className="col col-lg-12"  >
                            <div className="card cardEmpresas bg-light ">
        <div className=" bg-dark text-white text-center card-header">Guía de Remisión - Remitente {this.state.Serie} - {this.state.NumeroComprobante}</div>{/* Dinamico la Serie y número correlativo */}

                                <div className="card-body">
                                    {/* <form onSubmit={this.newGuíaRemisión}> */}
                                        {/*  */}
                                        {/* Ruc y Razon Social */}
                                        <div className="row form-group col-12">
                                            <label className="col-2" >Ruc</label> 
                                            <input required
                                                name="Ruc" 
                                                className="empresa_input form-control col-2" 
                                                disabled 
                                                type="text"
                                                value={this.state.Ruc}
                                            />
                                            <label className="col-2" >Razón Social</label> 
                                            <input required
                                                name="RazonSocial" 
                                                className="empresa_input form-control col-6" 
                                                disabled 
                                                type="text"
                                                value={this.state.RazonSocial}
                                            />
                                        </div>
                                        {/* Info de la empresa */}
                                        <div className="row form-group col-12">
                                            <label className="col-2" >Sucursal</label> 
                                            <input required
                                                name="Sucursal" 
                                                className="empresa_input form-control col-3" 
                                                disabled 
                                                type="text"
                                                value={this.state.Sucursal}
                                            />
                                            <label className="col-2" >Dirección</label> 
                                            <input required
                                                name="Direccion" 
                                                className="empresa_input form-control col-5" 
                                                disabled 
                                                type="text"
                                                value={this.state.Direccion}
                                            />
                                        </div>
                                        {/* Fechas (Emision e Inicio de traslado) */}
                                        <div className="row form-group col-12">
                                            <label className="col-2">Fecha de Emisión </label>
                                            <input  name="FechaDeEmision" onChange={this.handleChangeUnicos} className="empresa_input form-control col-2" type="date"  />
                                            <label className="col-3">Fecha de Inicio de Traslado</label>
                                            <input  name="FechaDeInicioDeTraslado"onChange={this.handleChangeUnicos} className="empresa_input form-control col-2" type="date"/>
                                        </div>
                                        {/* Documento */}
                                        <div className="row form-group col-12">
                                            <label className="col-2" >Documento</label> 
                                            <button  id="docOrigen" 
                                                className="btn btn-outline-dark dropdown-toggle col-2" 
                                                name="docOrigen" 
                                                aria-haspopup="true" 
                                                aria-expanded="false"
                                                onClick={this.handleOpenModal}>
                                                Buscar
                                            </button>{/* Modal */}
                                            <label className="col-1"></label> 
                                            <label className="col-4"> {this.state.SerieRV} - {this.state.NumeroComprobanteRV}</label>
                                        </div>
                                        {/* Motivo de translado */}
                                        <div className="row form-group col-12">
                                            <label className="col-2" >Motivo de Traslado</label> 
                                            <select  className="btn btn-outline-dark dropdown-toggle col-6" aria-haspopup="true" name="IdMotivoDeTraslado" value={this.state.IdMotivoDeTraslado} onChange={this.handleChangeUnicos}>{
                                                this.state.dataMotivos.Motivos.map((obj) => {
                                                    return <option key={obj.IdMotivoDeTraslado} value={obj.IdMotivoDeTraslado}>{obj.Nombre}</option> 
                                                })}
                                            </select>
                                        </div>
                                        {/* Descripcion del Motivo de translado */}
                                        <div className="row form-group col-12">
                                            <label className="col-4" >Descipción del Motivo de Traslado</label> 
                                            <input required
                                                name="DescripcionMotivoTraslado" 
                                                className="empresa_input form-control col-8" 
                                                type="text"
                                                onChange={this.handleChangeUnicos} 
                                            />
                                        </div>
                                        {/* Descripcion del Motivo de translado */}
                                        <div className="row form-group col-12">
                                            <label className="col-2" >Ubigeo de Salida</label> 
                                            <select onChange ={this.handleChangeRegionSalida} className="form-control custom-select col-3 m-2" name="RegionSalida"
                                            value={this.state.RegionSalida}>
                                                <option value={null}>Selecccione región</option>
                                                {
                                                    this.state.dataregSalida.map((item)=>{
                                                        return <option key={item.IdUbigeo} value={item.CodRegion}> {item.NombreUbigeo} </option>
                                                    })
                                                }
                                            </select>
                                            <select onChange={this.handleChangeProvinciaSalida} className="form-control custom-select col-3 m-2" name="ProvinciaSalida"
                                            value={this.state.ProvinciaSalida}>
                                                <option value={null}>Selecccione provincia</option>
                                                {
                                                    this.state.dataprovSalida.map((item)=>{
                                                        return <option key={item.IdUbigeo} value={item.CodProvincia}> {item.NombreUbigeo} </option>
                                                    })
                                                }
                                            </select>
                                            <select onChange={this.handleChangeDistritoSalida} className="form-control custom-select col-3 m-2" name="DistritoSalida" 
                                            value={this.state.DistritoSalida}>
                                                <option value={null}>Selecccione distrito</option>
                                                {
                                                    this.state.datadistSalida.map((item)=>{
                                                        return <option key={item.IdUbigeo} value={item.CodDistrito}> {item.NombreUbigeo} </option>
                                                    })
                                                }
                                            </select>
                                        </div>
                                        {/* Descripcion del Motivo de translado */}
                                        <div className="row form-group col-12">
                                            <label className="col-2" >Dirección de Salida</label> 
                                            <input required
                                                name="DireccionDeSalida" 
                                                className="empresa_input form-control col-10" 
                                                type="text"
                                                onChange={this.handleChangeUnicos} 
                                            />
                                        </div>
                                        {/* DESTINATARIO */}
                                        <div className="row form-group col-12">
                                            <label className="col-2" >DESTINATARIO</label> 
                                        </div>
                                        <div className="row form-group col-12 ">
                                            <label className="col-2" >Tipo de Documento</label> 
                                            <select className="btn btn-outline-dark dropdown-toggle col-3" name="TipoDocDestinatario" onChange={this.handleChangeUnicos} aria-haspopup="true" aria-expanded="false" >
                                                <option value="RUC" defaultValue>RUC</option> {/* Buscar en Sunat y ya no en cliente.... o si? */}
                                                <option value="DNI">DNI</option>
                                            </select>
                                            <label className="col-2" >Num. Documento</label> 
                                            <input required
                                                disabled={this.state.destinatarioDisabled}
                                                name="NumeroDocDestinatario" 
                                                className="empresa_input form-control col-3" 
                                                type="text"
                                                value={this.state.NumeroDocDestinatario}
                                                onChange={this.handleChangeUnicos} 
                                            />
                                        </div>
                                        <div className="row form-group col-12 ">
                                            <label className="col-4" >Apellidos y nombres o razón social</label> 
                                            <input required
                                                disabled={this.state.destinatarioDisabled}
                                                name="RazonSocialDestinatario" 
                                                className="empresa_input form-control col-8" 
                                                type="text"
                                                value={this.state.RazonSocialDestinatario}
                                                onChange={this.handleChangeUnicos} 
                                            />
                                        </div>
                                        
                                        {/* Ubigeo de llegada */}
                                        <div className="row form-group col-12">
                                            <label className="col-2" >Ubigeo de Llegada</label> 
                                            <select onChange ={this.handleChangeRegionLlegada} className="form-control custom-select col-3 m-2" name="RegionLlegada"
                                            value={this.state.RegionLlegada}>
                                                <option value={null}>Selecccione región</option>
                                                {
                                                    this.state.dataregLlegada.map((item)=>{
                                                        return <option key={item.IdUbigeo} value={item.CodRegion}> {item.NombreUbigeo} </option>
                                                    })
                                                }
                                            </select>
                                            <select onChange={this.handleChangeProvinciaLlegada} className="form-control custom-select col-3 m-2" name="ProvinciaLlegada"
                                            value={this.state.ProvinciaLlegada}>
                                                <option value={null}>Selecccione provincia</option>
                                                {
                                                    this.state.dataprovLlegada.map((item)=>{
                                                        return <option key={item.IdUbigeo} value={item.CodProvincia}> {item.NombreUbigeo} </option>
                                                    })
                                                }
                                            </select>
                                            <select onChange={this.handleChangeDistritoLlegada} className="form-control custom-select col-3 m-2" name="DistritoLlegada" 
                                            value={this.state.DistritoLlegada}>
                                                <option value={null}>Selecccione distrito</option>
                                                {
                                                    this.state.datadistLlegada.map((item)=>{
                                                        return <option key={item.IdUbigeo} value={item.CodDistrito}> {item.NombreUbigeo} </option>
                                                    })
                                                }
                                            </select>
                                        </div>
                                        {/* Direccipon de llegada */}
                                        <div className="row form-group col-12">
                                            <label className="col-2" >Dirección de Llegada</label> 
                                            <input required
                                                name="DireccionDeLlegada" 
                                                className="empresa_input form-control col-10" 
                                                type="text"
                                                onChange={this.handleChangeUnicos} 
                                            />
                                        </div>
                                        {/* TRANSPORTE */}
                                        <div className="row form-group col-12">
                                            <label className="col-2" >TRANSPORTE</label> 
                                        </div>

                                        {/* Tipo de transporte e info de vehículos */}
                                        <div className="row form-group col-12 ">
                                            <label className="col-3" >Vehículo:  </label> 
                                            <label className="col-1" ></label> 
                                            <SelectSearch
                                                name="IdVehiculo"
                                                value={this.state.IdVehiculo}
                                                onChange={(e)=>this.handleVehiculoChange(e)}
                                                options={this.ListaVehiculos(this.state.dataVehiculos.Vehiculos)}
                                                className="select-search-box"
                                                placeholder="Seleccionar Vehiculo"
                                                required
                                            />
                                        </div>
                                        {/* Info Transportista */}
                                        <div className="row form-group col-12 ">
                                            <label className="col-3" >Transportista:  </label> 
                                            <label className="col-1" ></label> 
                                            <SelectSearch
                                                name="IdTransportista"
                                                value={this.state.IdTransportista}
                                                onChange={(e)=>this.handleTransportistaChange(e)}
                                                options={this.ListaTransportistas(this.state.dataTransportistas.Transportistas)}
                                                className="select-search-box"
                                                placeholder="Seleccionar Piloto"
                                                required
                                            />
                                        </div>
                                        {/* Tabla con la lista de transportistas */}
                                        <div className="row form-group col-12">
                                            <label className="col-3" >
                                                <input type="checkbox" 
                                                onChange={this.handleChangeCheckBox} 
                                                name={"HabilitarCoPiloto"} 
                                                checked={this.state.HabilitarCoPiloto}
                                                value={this.state.HabilitarCoPiloto}
                                                /> Co - Transportista:  
                                            </label> 
                                            <label className="col-1" ></label> 
                                            <div hidden={!this.state.HabilitarCoPiloto}>
                                                <SelectSearch
                                                    name="IdCoTransportista"
                                                    value={this.state.IdCoTransportista}
                                                    onChange={(e)=>this.handleCoTransportistaChange(e)}
                                                    options={this.ListaTransportistas(this.state.dataCoTransportistas)}
                                                    className="select-search-box"
                                                    placeholder="Seleccionar Copiloto"
                                                />
                                            </div>
                                        </div>
                                        {<Modal
                                            isOpen={this.state.statusModal}
                                            onClose={this.handleOnCloseModal}
                                        >
                                            <RegistroVentaList
                                                 state = {this.state}
                                                 handleMonthPickerChange = {this.handleMonthPickerChange}
                                                 obtenerRV = {this.obtenerRV}
                                            />
                                        </Modal>}
                                        <div className="row form-group col-12">
                                            <label className="col-2" >PRODUCTOS</label> 
                                        </div>
                                        <div className="row form-group col-12">
                                            <div className="col-2"></div>
                                            <div className="col-8">
                                                <ReactTable
                                                    id="table-productos-venta"
                                                    data={this.state.DetallesVenta}
                                                    filterable
                                                    defaultFilterMethod={(filter, row) =>
                                                    String(row[filter.id]) === filter.value
                                                    }
                                                    columns={[
                                                    {
                                                        columns: [
                                                        {
                                                            Header: "Cantidad",
                                                            id: "Cantidad",
                                                            accessor: d => d.Cantidad,
                                                            filterMethod: (filter, rows) =>
                                                            matchSorter(rows, filter.value, { keys: ["Cantidad"] }),
                                                            filterAll: true
                                                        },
                                                        {
                                                            Header: "Nombre Producto",
                                                            id: "NombreProducto",
                                                            accessor: d => d.NombreProducto,
                                                            filterMethod: (filter, rows) =>
                                                            matchSorter(rows, filter.value, {
                                                                keys: ["NombreProducto"]
                                                            }),
                                                            filterAll: true
                                                        },
                                                        {
                                                            Header: "Precio",
                                                            id: "PrecioVenta",
                                                            accessor: d =>
                                                            d.PrecioVenta.toLocaleString("en", {
                                                                minimumFractionDigits: 2,
                                                                maximumFractionDigits: 2
                                                            }),
                                                            filterMethod: (filter, rows) =>
                                                            matchSorter(rows, filter.value, {
                                                                keys: ["PrecioVenta"]
                                                            }),
                                                            style: {
                                                            textAlign: "right"
                                                            },
                                                            filterAll: true
                                                        },
                                                        {
                                                            Header: "Importe",
                                                            id: "Importe",
                                                            accessor: d =>
                                                            d.Importe.toLocaleString("en", {
                                                                minimumFractionDigits: 2,
                                                                maximumFractionDigits: 2
                                                            }),
                                                            filterMethod: (filter, rows) =>
                                                            matchSorter(rows, filter.value, {
                                                                keys: ["Importe"]
                                                            }),
                                                            style: {
                                                            textAlign: "right"
                                                            },
                                                            filterAll: true
                                                        }
                                                        ]
                                                    }
                                                    ]}
                                                    defaultPageSize={5}
                                                    className="-striped -highlight"
                                                    previousText="Anterior"
                                                    nextText="Siguiente"
                                                    noDataText="No se encontraron registros"
                                                    loadingText="Cargando..."
                                                    ofText="de"
                                                    rowsText="filas"
                                                    pageText="Página"
                                                    pageSizeOptions={[5,10, 20, 25, 50, 100]}
                                                />
                                            </div>
                                        </div>
                                        <div className="row form-group col-12">
                                            
                                        </div>
                                    {/* </form> */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </React.Fragment>
        )
        
    }

}

export default GuiaRemision;