import React from 'react';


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
            LicenciaTransportista:"",
            NumeroDocTransportista:"",
            DocumentoTransportista:"DNI",
            Modelo:"",
            Placa:"",
            tipoTransporte:"PUBLICO",
            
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

            vehiculos:[],
            transportistas:[]
        }

    }

    componentDidMount() {
        this.getInfoSucursal();
        this.getMotivosDeTraslado();
        this.listaUbigeos();
        //setInterval(this.listaClientes,5000);

    }

    addVehiculo = () => {

        console.log("vehiculo")
    }
    
    addTransportista = () => {
        console.log("transportista")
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
            console.log(this.state.dataSucursal[0])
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
        // console.log(this.state.UbigeoSalida)
    };
    // CargarProvinciasSalida = async (codreg) => {
    //     const dataP = await this.state.dataUbigeos.results.filter((item) => {
    //         return item.CodRegion === codreg && item.CodDistrito === "00" && item.CodProvincia != "00"
    //     });
    //     // console.log(dataP);
    //     this.setState({
    //         dataprovSalida: dataP,
    //         RegionSalida: codreg,
    //         ProvinciaSalida: null,
    //         datadistSalida: [],
    //     });
    //     //console.log(this.state);
    // };
    // CargarDistritosSalida = async (codprov) => {
    //     const dataD = await this.state.dataUbigeos.results.filter((item) => {
    //         return item.CodRegion === this.state.RegionSalida && item.CodProvincia === codprov && item.CodDistrito != "00"
    //     });
    //     this.setState({
    //         datadistSalida: dataD,
    //         ProvinciaSalida: codprov,
    //         DistritoSalida: null
    //     });
    // };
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
        console.log(e.target.name, e.target.value)
    };

    newGuíaRemisión = () => {

    }

    render(){
        return(
            <React.Fragment>
                <div className="container text-right">
                    <div className="row justify-content-md-center">
                        <div className="col col-lg-12"  >
                            <div className="card cardEmpresas bg-light ">
                                <div className=" bg-dark text-white text-center card-header">Guía de Remisión - Remitente G001 - 0001</div>{/* Dinamico la Serie y número correlativo */}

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
                                        {/* Motivo de translado */}
                                        <div className="row form-group col-12">
                                            <label className="col-2" >Otro Documento</label> 
                                            <button  id="docOrigen" className="btn btn-outline-dark dropdown-toggle col-2" name="docOrigen" aria-haspopup="true" aria-expanded="false" />{/* Modal */}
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
                                                name="NumeroDocDestinatario" 
                                                className="empresa_input form-control col-3" 
                                                type="text"
                                                onChange={this.handleChangeUnicos} 
                                            />
                                        </div>
                                        <div className="row form-group col-12 ">
                                            <label className="col-4" >Apellidos y nombres o razón social</label> 
                                            <input required
                                                name="RazonSocialDestinatario" 
                                                className="empresa_input form-control col-8" 
                                                type="text"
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
                                            <label className="col-2" >Tipo de Transporte</label> 
                                            <select onChange={this.handleChangeUnicos} className="btn btn-outline-dark dropdown-toggle col-2" name="tipoTransporte" aria-haspopup="true" aria-expanded="false" >
                                                <option value="PUBLICO" defaultValue>PUBLICO</option>
                                                <option value="PRIVADO">PRIVADO</option>
                                            </select>
                                            <label className="col-1" >Placa </label> 
                                            <input required
                                                name="Placa" 
                                                className="empresa_input form-control col-2" 
                                                type="text"
                                                onChange={this.handleChangeUnicos}
                                            />
                                            <label className="col-1" >Modelo </label> 
                                            <input required
                                                name="Modelo" 
                                                className="empresa_input form-control col-2" 
                                                type="text"
                                                onChange={this.handleChangeUnicos}
                                            />
                                            <label className="col-1"></label>
                                            <button required
                                                name="AddVehiculo" 
                                                className="empresa_button form-control col-1" 
                                                type="text"
                                                onClick={this.addVehiculo}
                                            > Add</button>
                                        </div>
                                        {/* Tabla con la lista de vehículos */}
                                        <div className="row form-group col-12">
                                            <label className="col-2"></label>
                                            <table className="table table-hover col-8">
                                                <thead className="text-center bg-dark text-white">
                                                    <tr>
                                                        <th scope="col-1">Nro.</th>
                                                        <th scope="col-2">Nro. Placa</th>
                                                        <th scope="col-2">Modelo</th>
                                                        <th scope="col-2">Acción</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {/* {listEmpresas(this.props.empresasFiltradas, this.props.handleOnClick)} */}
                                                </tbody>
                                            </table>
                                        </div>
                                        {/* Info Transportista */}
                                        <div className="row form-group col-12 ">
                                            <label className="col-2" >Tipo de Documento</label> 
                                            <select onChange={this.handleChangeUnicos} className="btn btn-outline-dark dropdown-toggle col-2" name="DocumentoTransportista" aria-haspopup="true" aria-expanded="false" >
                                                <option value="DTSoRUC">DT.S/RUC</option>
                                                <option defaultValue="DNI" selected>DNI</option>
                                                <option value="CEXT">C. EXT.</option>
                                                <option value="PASAPORTE">PASAPORTE</option>
                                                <option value="DECDIPL">DEC.DIPL.</option>
                                            </select>
                                            <label className="col-1" >Nro </label> 
                                            <input required
                                                name="NumeroDocTransportista" 
                                                className="empresa_input form-control col-2" 
                                                type="text"
                                                onChange={this.handleChangeUnicos}
                                            />
                                            <label className="col-1" >Nro. Lic</label> 
                                            <input required
                                                name="LicenciaTransportista" 
                                                className="empresa_input form-control col-2" 
                                                type="text"
                                                onChange={this.handleChangeUnicos}
                                            />
                                            <label className="col-1"></label>
                                            <button required
                                                name="AddVehiculo" 
                                                className="empresa_button form-control col-1" 
                                                type="text"
                                                onClick={this.addTransportista}
                                            > Add</button>
                                        </div>
                                        {/* Tabla con la lista de transportistas */}
                                        <div className="row form-group col-12">
                                            <label className="col-1"></label>
                                            <table className="table table-hover col-10">
                                                <thead className="text-center bg-dark text-white">
                                                    <tr>
                                                        <th scope="col-1">Nro.</th>
                                                        <th scope="col-2">Rol</th>
                                                        <th scope="col-1">Tipo Documento</th>
                                                        <th scope="col-2">Número de Documento</th>
                                                        <th scope="col-2">Acción</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {/* {listEmpresas(this.props.empresasFiltradas, this.props.handleOnClick)} */}
                                                </tbody>
                                            </table>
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