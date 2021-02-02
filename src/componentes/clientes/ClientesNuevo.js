import React from 'react';
import PageLoading from './PageLoading';
import ClienteForm from "./ClientesForm";
import cheerio from "cheerio";
import swal from "sweetalert";

class ClientesNuevo extends React.Component {
    constructor() {
        super();
        this.state = {
            loading: false,
            error: null,
            msjerror: "",
            form: {
                IdCliente: "1",
                IdTipoCliente: "1",
                IdTipoPersona: "1",
                IdTipoDocumento: "1",
                NroTipoDocumento: "",
                RazonSocial: "",
                NombreComercial: "",
                ApellidoPaterno: "",
                ApellidoMaterno: "",
                PrimerNombre: "",
                SegundoNombre: "",
                Direccion: "",
                Telefono: "",
                Celular: "",
                CorreoElectronico: "",
                PersonaContacto: "",
                BuenContribuyente: false,
                AgentePercepcion: false,
                AgenteRetencion: false,
                Prico: false,
                DAOT: false,
                CIIU: null,
                IdTipoMoneda: null,
                LineaCredito: null,
                FormaPago: null,
                EstadoSunat: null,
                Situacion: null,
                Ubigeo: "",
                Region: "",
                Provincia: "",
                Distrito: "",
                IdEmpresa: "1",
                Estado: "Activo",
            },
            data: {
                results: []
            },
            dataMoneda: {
                results: []
            },
            respuestaInsert: undefined,
            datareg: [],
            dataprov: [],
            datadist: [],
        };
    }

    componentDidMount() {
        this.listaUbigeos();
        this.listaMonedas();
        //setInterval(this.listaClientes,5000);

    }

    /* ******************************************************************
            FUNCION: OBTIENE LA LISTA DE UBIGEOS
    * ******************************************************************/
    listaUbigeos = async () => {
        this.setState({loading: true, error: null});
        try {
            const response = await fetch(`/api/clientes/ubigeos/`);
            const data = await response.json();
            this.setState({
                loading: false,
                data: data,
            });

            const dataR = await this.state.data.results.filter((item) => {
                return item.CodProvincia === "00"
            });
            this.setState({
                datareg: dataR,
            });

        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    };

    /* ******************************************************************
            FUNCION: OBTIENE LA LISTA DE MONEDAS
    * ******************************************************************/
    listaMonedas = async () => {
        this.setState({loading: true, error: null});
        try {
            const response = await fetch(`/api/clientes/monedas/`);
            const dataMoneda = await response.json();
            this.setState({
                loading: false,
                dataMoneda: dataMoneda,

            });

        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    };


    /* ******************************************************************
            FUNCION: CREA UN NUEVO CLIENTE
    * ******************************************************************/
    crearCliente = async () => {
        this.setState({loading: true, error: null});
        if (this.state.form.PrimerNombre.length > 0 || this.state.form.RazonSocial.length > 0) {
            try {
                const config = {
                    method: 'POST',
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        IdCliente: "1",
                        IdTipoCliente: this.state.form.IdTipoCliente,
                        IdTipoPersona: this.state.form.IdTipoPersona,
                        IdTipoDocumento: this.state.form.IdTipoDocumento,
                        NroTipoDocumento: this.state.form.NroTipoDocumento,
                        RazonSocial: this.state.form.RazonSocial,
                        NombreComercial: this.state.form.NombreComercial,
                        ApellidoPaterno: this.state.form.ApellidoPaterno,
                        ApellidoMaterno: this.state.form.ApellidoMaterno,
                        PrimerNombre: this.state.form.PrimerNombre,
                        SegundoNombre: this.state.form.SegundoNombre,
                        Ubigeo: this.state.form.Ubigeo,
                        Direccion: this.state.form.Direccion,
                        Telefono: this.state.form.Telefono,
                        Celular: this.state.form.Celular,
                        CorreoElectronico: this.state.form.CorreoElectronico,
                        PersonaContacto: this.state.form.PersonaContacto,
                        BuenContribuyente: this.state.form.BuenContribuyente ? 'Si' : 'No',
                        AgentePercepcion: this.state.form.AgentePercepcion ? 'Si' : 'No',
                        AgenteRetencion: this.state.form.AgenteRetencion ? 'Si' : 'No',
                        Prico: this.state.form.Prico ? 'Si' : 'No',
                        DAOT: this.state.form.DAOT ? 'Si' : 'No',
                        CIIU: this.state.form.CIIU,
                        IdTipoMoneda: this.state.form.IdTipoMoneda ? this.state.form.IdTipoMoneda : null,
                        LineaCredito: this.state.form.LineaCredito,
                        FormaPago: this.state.form.FormaPago ? this.state.form.FormaPago : null,
                        EstadoSunat: this.state.form.EstadoSunat ? this.state.form.EstadoSunat : null,
                        Situacion: this.state.form.Situacion ? this.state.form.Situacion : null,
                        IdEmpresa: 1,
                        Estado: this.state.form.Estado,
                    })
                };
                console.log(config);
                const response = await fetch(`/api/clientes`, config);
                const rpta = await response.json();
                this.setState({
                    loading: false,
                    respuestaInsert: rpta[0][0].estado,
                });
                /* LUEGO DE REALIZAR EL REGISTRO REGRESAMOS A LA PAGINA DONDE LISTA LOS CLIENTES */
                /* ============================================================================= */
                // console.log("Hola");
                // console.log(rpta);
                // console.log(this.state.respuestaInsert);
                if (this.state.respuestaInsert == 'Insertado') {
                    if (this.props.sw) {
                        this.props.listaClientes();
                    } else {
                        this.props.AsignarValorDoc(this.state.form);
                    }
                    this.props.onClose();
                }


            } catch (error) {
                this.setState({
                    loading: false,
                    error: error,
                });
            }
        }

    };

    /* ******************************************************************
            FUNCION: CONTROLA EVENTOS CHANGE
    * ******************************************************************/
    handleChange = (e) => {
        if (e.target.name == "NroTipoDocumento" && /[a-zA-Z]/.test(e.target.value)) {

        } else {
            this.setState({
                form: {
                    ...this.state.form,
                    [e.target.name]: e.target.value,

                },
            });
        }
        // this.setState({
        //     form: {
        //         ... this.state.form,
        //         [e.target.name]: e.target.value,

        //     },
        // });

    }

    /* ******************************************************************
            FUNCION: CONTROLA EVENTOS CHECKED
    * ******************************************************************/
    handleChangeCheckBox = (e) => {
        this.setState({
            form: {
                ...this.state.form,
                [e.target.name]: e.target.checked

            },
        });
    }

    /* ******************************************************************
            FUNCION: CONTROLA EVENTO CHANGE DE REGIONES
    * ******************************************************************/
    handleChangeRegion = (e) => {
        const dataP = this.state.data.results.filter((item) => {
            return item.CodRegion === e.target.value && item.CodDistrito === "00" && item.CodProvincia != "00"
        });
        // console.log(dataP);
        this.setState({
            dataprov: dataP,
            form: {
                ...this.state.form,
                Ubigeo: e.target.value,
                Region: e.target.value,
                Provincia: null,
            },
            datadist: [],
        });
        //console.log(this.state);
    };

    /* ******************************************************************
            FUNCION: CONTROLA EVENTO CHANGE DE PROVINCIAS
    * ******************************************************************/
    handleChangeProvincia = (e) => {
        const dataD = this.state.data.results.filter((item) => {
            return item.CodRegion === this.state.form.Region && item.CodProvincia === e.target.value && item.CodDistrito != "00"
        });
        this.setState({
            datadist: dataD,
            form: {
                ...this.state.form,
                Ubigeo: `${this.state.form.Region}${e.target.value}`,
                Provincia: e.target.value,
                Distrito: null,
            },

        });

    };

    /* ******************************************************************
            FUNCION: CONTROLA EVENTO CHANGE DE DISTRITOS
    * ******************************************************************/
    handleChangeDistrito = (e) => {
        this.setState({
            form: {
                ...this.state.form,
                [e.target.name]: e.target.value,
                Ubigeo: `${this.state.form.Region}${this.state.form.Provincia}${e.target.value}`,

            },
        });

    };


    /* ******************************************************************
            FUNCION: API TRAE LOS DATOS DE UNA PERSONA POR DNI
    * ******************************************************************/
    TraerClientePorDNIAnt = async (dni) => {
        try {
            const prefijo = `https://cors-anywhere.herokuapp.com/`
            const response = await fetch(`${prefijo}http://aplicaciones007.jne.gob.pe/srop_publico/Consulta/Afiliado/GetNombresCiudadano?DNI=${dni}`);
            const persona = await response.text();
            console.log(persona);
            const partes = persona.split("|");
            const nombres = partes[2].split(" ");
            this.setState({
                form: {
                    ...this.state.form,
                    ApellidoPaterno: partes[0] ? partes[0] : '---',
                    ApellidoMaterno: partes[1],
                    PrimerNombre: nombres[0] ? nombres[0] : '',
                    SegundoNombre: nombres[1] ? nombres[1] : '',
                },
            });

        } catch (error) {
            console.log(`Error --- >${error}`);
        }
    };
    /* ******************************************************************
            FUNCION: API TRAE LOS DATOS DE UNA PERSONA POR DNI
    * ******************************************************************/
    TraerClientePorDNI = async (dni) => {
        if (dni.length === 8) {
            try {

                const prefijo = `https://cors-anywhere.herokuapp.com/`
                const response = await fetch(`${prefijo}https://eldni.com/pe/buscar-por-dni`);
                const html = await response.text();

                const $ = cheerio.load(html);

                let formBuscarDni = $("#buscar-por-dni");
                formBuscarDni.find("input#dni").val(dni);
                let responseBuscarDni = await fetch(formBuscarDni.attr('action'), {
                    method: 'POST',
                    mode: 'cors',
                    cache: 'no-cache',
                    credentials: 'same-origin',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                    redirect: 'follow',
                    referrerPolicy: 'no-referrer',
                    body: formBuscarDni.serialize()
                });

                let htmlData = await responseBuscarDni.text();
                const htmlResponse = cheerio.load(htmlData);


                var vNombre = htmlResponse('[class="table table-striped table-scroll"] tr:last-child td:nth-last-child(3)')
                    .text()
                    .trim();
                var vPaterno = htmlResponse('[class="table table-striped table-scroll"] tr:last-child td:nth-last-child(2)')
                    .text()
                    .trim();
                var vMaterno = htmlResponse('[class="table table-striped table-scroll"] tr:last-child td:nth-last-child(1)')
                    .text()
                    .trim();


                const nombres = vNombre.split(" ");
                this.setState({
                    form: {
                        ...this.state.form,
                        IdTipoPersona: "1",
                        IdTipoDocumento: "1",
                        ApellidoPaterno: vPaterno ? vPaterno : '---',
                        ApellidoMaterno: vMaterno ? vMaterno : '---',
                        PrimerNombre: nombres[0] ? nombres[0] : '',
                        SegundoNombre: nombres[1] ? nombres[1] : '',
                    },
                });

            } catch (error) {
                console.log(`Error --- >${error}`);
            }
        } else {
            await this.TraerClientePorRUC_API(dni)
        }
        console.log(this.state.form)
    };

    /* ******************************************************************
            FUNCION: API TRAE LOS DATOS DE UNA PERSONA POR DNI
    * ******************************************************************/
    TraerClientePorRUC = async (ruc) => {
        try {
            const prefijo = `https://cors-anywhere.herokuapp.com/`
            const response = await fetch(`${prefijo}https://api.sunat.cloud/ruc/${ruc}`, {mode: 'cors'});
            const cliente = await response.json();
            //console.log(cliente);
            switch (ruc.charAt(0)) {
                case "2":
                    this.setState({
                        form: {
                            ...this.state.form,
                            IdTipoPersona: "2",
                            IdTipoDocumento: "6",
                            NroTipoDocumento: cliente.ruc,
                            RazonSocial: cliente.razon_social,
                            NombreComercial: cliente.nombre_comercial,
                            EstadoSunat: cliente.contribuyente_estado == 'ACTIVO' ? 'Activo' : '',
                            Situacion: cliente.contribuyente_condicion == 'HABIDO' ? 'Habido' : '',
                            Direccion: cliente.domicilio_fiscal
                        },
                    });
                    break;

                case "1":
                    this.setState({
                        form: {
                            ...this.state.form,
                            IdTipoPersona: "1",
                            IdTipoDocumento: "6",
                            NroTipoDocumento: cliente.ruc,
                            RazonSocial: cliente.razon_social,
                            NombreComercial: cliente.nombre_comercial,
                            EstadoSunat: cliente.contribuyente_estado == 'ACTIVO' ? 'Activo' : '',
                            Situacion: cliente.contribuyente_condicion == 'HABIDO' ? 'Habido' : '',
                            Direccion: cliente.domicilio_fiscal
                        },
                    });
                    break;

                default:
                    break;
            }

        } catch (error) {
            console.log(`Error --- >${error}`);
        }

    };

    /* ******************************************************************
            FUNCION: API TRAE LOS DATOS DE UN CONTRIBUYENTE POR RUC O DNI
    * ******************************************************************/
    TraerClientePorRUC_API = async (ruc) => {
        if (ruc.length == 11) {
            try {
                // const prefijo=`https://cors-anywhere.herokuapp.com/`
                // const response = await fetch(`${prefijo}http://190.117.160.67:3000/contribuyente/ruc/${ruc}`,{mode: 'cors'});
                const response = await fetch(`${process.env.REACT_APP_API_CONSULTA_RUC}/${ruc}`);
                const cliente = await response.json();
                //console.log(cliente.body[0]);

                if (cliente.body[0]) {
                    switch (ruc.charAt(0)) {
                        case "2":
                            this.setState({
                                form: {
                                    ...this.state.form,
                                    IdTipoPersona: "2",
                                    IdTipoDocumento: "6",
                                    NroTipoDocumento: cliente.body[0].RUC,
                                    RazonSocial: cliente.body[0].RAZON_SOCIAL,
                                    NombreComercial: cliente.body[0].RAZON_SOCIAL,
                                    EstadoSunat: cliente.body[0].ESTADO == 'ACTIVO' ? 'Activo' : '',
                                    Situacion: cliente.body[0].CONDICION_DOMICILIO == 'HABIDO' ? 'Habido' : '',
                                    Direccion: cliente.body[0].DIRECCION,
                                    Ubigeo: cliente.body[0].UBIGEO
                                },
                            });
                            break;

                        case "1":
                            this.setState({
                                form: {
                                    ...this.state.form,
                                    IdTipoPersona: "1",
                                    IdTipoDocumento: "6",
                                    NroTipoDocumento: cliente.body[0].RUC,
                                    RazonSocial: cliente.body[0].RAZON_SOCIAL,
                                    NombreComercial: cliente.body[0].RAZON_SOCIAL,
                                    EstadoSunat: cliente.body[0].ESTADO == 'ACTIVO' ? 'Activo' : '',
                                    Situacion: cliente.body[0].CONDICION_DOMICILIO == 'HABIDO' ? 'Habido' : '',
                                    Direccion: cliente.body[0].DIRECCION,
                                    Ubigeo: cliente.body[0].UBIGEO
                                },
                            });
                            break;

                        default:
                            break;
                    }

                    await this.CargarProvincias(cliente.body[0].UBIGEO.toString().substr(0, 2));
                    await this.CargarDistritos(cliente.body[0].UBIGEO.toString().substr(2, 2));
                    this.setState({
                        form: {
                            ...this.state.form,
                            Region: this.state.form.Ubigeo.toString().substr(0, 2),
                            Provincia: this.state.form.Ubigeo.toString().substr(2, 2),
                            Distrito: this.state.form.Ubigeo.toString().substr(4, 2),
                        },
                    });
                } else {
                    this.setState({
                        msjerror: "Contribuyente No Existe en BD SUNAT"
                    })
                }

            } catch (error) {
                console.log(`Error --- >${error}`);
            }
        } else {
            await this.TraerClientePorDNI(ruc)
        }
        console.log(this.state.form)
    };

    CargarProvincias = async (codreg) => {
        const dataP = await this.state.data.results.filter((item) => {
            return item.CodRegion === codreg && item.CodDistrito === "00" && item.CodProvincia != "00"
        });
        // console.log(dataP);
        this.setState({
            dataprov: dataP,
            form: {
                ...this.state.form,
                Region: codreg,
                Provincia: null
            },
            datadist: [],
        });
        //console.log(this.state);
    };

    CargarDistritos = async (codprov) => {
        const dataD = await this.state.data.results.filter((item) => {
            return item.CodRegion === this.state.form.Region && item.CodProvincia === codprov && item.CodDistrito != "00"
        });
        this.setState({
            datadist: dataD,
            form: {
                ...this.state.form,
                Provincia: codprov,
                Distrito: null
            },

        });
    };

    handleSubmit = async (e) => {
        e.preventDefault();
        if (this.state.form.NroTipoDocumento === "" || !this.state.form.NroTipoDocumento) {
            swal({
                title: 'Atención',
                text: `El cliente debe tener nro de documento`,
                icon: 'info'
            })
        } else {
            this.crearCliente();
        }
    };

    handleSubmitVolver = async (e) => {
        e.preventDefault();
        if (this.props.sw) {
            this.props.history.push('/listaclientes');
        }
    };

    handleSubmitDNI = async (e) => {
        e.preventDefault();
        if (this.state.form.NroTipoDocumento === "" || !this.state.form.NroTipoDocumento) {
            swal({
                title: 'Atención',
                text: `Ingrese nro de documento`,
                icon: 'info'
            })
        } else {
            this.TraerClientePorDNI(this.state.form.NroTipoDocumento);
        }
    };

    handleSubmitRUC = async (e) => {
        e.preventDefault();
        if (this.state.form.NroTipoDocumento === "" || !this.state.form.NroTipoDocumento) {
            swal({
                title: 'Atención',
                text: `Ingrese nro de documento`,
                icon: 'info'
            })
        } else {
            this.setState({
                error: null,
                msjerror: ""
            });
            await this.TraerClientePorRUC_API(this.state.form.NroTipoDocumento);

        }

    };

    render() {
        /* SI HUBO ERROR AL CARGAR LA DATA MOSTRAMOS EL ERROR */
        /* ================================================== */
        if (this.state.error) {
            return `Error: ${this.state.error.message}`;
        }

        /* MOSTRAMOS UN PRE-LOAD AL CARGAR LA DATA */
        /* ================================================== */
        if (this.state.loading === true && this.state.data === undefined) {
            return <PageLoading/>;
        }

        // const listaregiones= this.state.data.results.filter((item)=>{
        //     return item.CodProvincia==="00"
        // });

        return (
            // <div className="container">
            //     <div className="card">
            //         <div className="card-header bg-dark text-white text-center">Nuevo Cliente</div>
            //         <div className="card-body">
            <ClienteForm
                onClose={this.props.onClose}
                onChange={this.handleChange}
                onChangeCheckBox={this.handleChangeCheckBox}
                onChangeRegion={this.handleChangeRegion}
                onChangeProvincia={this.handleChangeProvincia}
                onChangeDistrito={this.handleChangeDistrito}
                onSubmit={this.handleSubmit}
                onSubmitVolver={this.handleSubmitVolver}
                onSubmitDNI={this.handleSubmitDNI}
                onSubmitRUC={this.handleSubmitRUC}
                formValues={this.state.form}
                error={this.state.error}
                datareg={this.state.datareg}
                dataprov={this.state.dataprov}
                datadist={this.state.datadist}
                dataMoneda={this.state.dataMoneda}
                respuestaInsert={this.state.respuestaInsert}
                accion="Registrar Cliente"
                msjerror={this.state.msjerror}
            />
            //         </div>
            //         <div className="card-footer text-muted text-center">
            //                 <p className="card-text">Notas de Ayuda...</p>
            //         </div>
            //     </div>
            // </div>
        )
    }
}

export default ClientesNuevo;

