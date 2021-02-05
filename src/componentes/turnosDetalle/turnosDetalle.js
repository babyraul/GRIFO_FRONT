import React from 'react';
import ListMovimientos from "../movimientosCaja/ListaMovimientosPorTurno.js"
import Modal from "../../componentes/Modal.js";
import jsPDF from "jspdf";
import moment from 'moment';
import Notify from '../Notify.js';
import Moment from 'react-moment';
import {BotonCancelar2, BotonInformacion, BotonLetras} from "../Plantillas/Botones";
import {loadLogoByRUC} from '../../helpers/funcionesGlobales.js';
import "../styles/TurnosDetalleStyle.css"
import {BOLETA, ESTADO_VENTA, FACTURA, TIPO_MOV_CAJA} from "../../Global";


class turnosDetalle extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            mostrarTurno: true,
            IdCaja: 0,
            dataCaj: {
                cajasSucursal: []
            },
            IdTurno: 0,
            dataTur: {
                turnos: []
            },
            //Info de movimientos por turnos
            IdMovimientos: 1,
            data: {
                movCajas: []
            },
            //Info de usuarios por sucursal
            IdUsuario: 0,
            dataUser: {
                usuariosSucursal: []
            },
            logoUrl: null,
            modalIsOpen: false,
            PDF: true,
            btnVerDetallesMov: true, //Se encarga de ver si se muestra o no el boton ver detalles movimiento en la lista. Acá SI es necesario ver detalles el movimiento
            fechaBusquedaInicio: '', //Buscar los turnos desde una fecha
            fechaBusquedaFin: '',
            //confirmar si hay data o hay un error
            loading: false,
            error: null,
            tiposPago: [],
            datosReporte: {},
            isLoadingReporte: false,

        }
        this.limpiarData = this.limpiarData.bind(this)
        this.obtenerCajas = this.obtenerCajas.bind(this);
        this.obtenerTurnos = this.obtenerTurnos.bind(this);
        this.obtenerUsuarios = this.obtenerUsuarios.bind(this);
        this.obtenerMovimientos = this.obtenerMovimientos.bind(this);
        this.handleChangeFechaBusqueda = this.handleChangeFechaBusqueda.bind(this);
        this.handleChangeUsuario = this.handleChangeUsuario.bind(this);
        this.handleSavePDF = this.handleSavePDF.bind(this);
        this.ToDay = this.ToDay.bind(this)
        this.onTipoPagoCheck = this.onTipoPagoCheck.bind(this);
        this.onClickGenerarReport = this.onClickGenerarReport.bind(this);
    }

    componentDidMount() {
        this.obtenerCajas();
        this.obtenerUsuarios();
        this.ToDay();
        this.fetchTiposPago();
    }

    fetchTiposPago() {
        fetch('/api/pagos/tipopagos')
            .then(async res => {
                let jsonRes = await res.json();
                jsonRes.respuesta.forEach(t => t['checked'] = true);
                this.setState({tiposPago: [...jsonRes.respuesta]});
            });
    }

    limpiarData = async () => {
        this.state.IdTurno = 0;
        this.setState({datosReporte: {}});
        await this.obtenerTurnos(0, false);
        await this.obtenerMovimientos(0);
    }

    obtenerCajas = async () => {
        // this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/turnos/cajas/`); //Trae Cajas por Sucursal
            const data = await response.json();
            this.setState({
                loading: false,
                dataCaj: data
            })
            //console.log(data)
        } catch (error) {
            this.setState({loading: false, error: error})
        }
    }

    obtenerUsuarios = async () => {
        // this.setState({loading:true, error:null})
        try {
            const response = await fetch(`/api/turnos/usuarios`); //Trae turnos por Sucursal
            const data = await response.json();
            // console.log(data)
            this.setState({
                loading: false,
                dataUser: data
            })
        } catch (error) {
            this.setState({loading: false, error: error})
        }
    }

    obtenerTurnos = async (IdCaja, mostrarNotify) => {

        if (this.state.fechaBusquedaInicio == '' && mostrarNotify == true) {
            return Notify("Debes ingresar una fecha de inicio", "warning", 1500)
        }
        if (this.state.fechaBusquedaFin == '' && mostrarNotify == true) {
            return Notify("Debes ingresar una fecha de fin", "warning", 1500)
        }
        if (this.state.IdCaja == '' && mostrarNotify == true) {
            return Notify("Debes seleccionar una caja", "warning", 1500)
        }
        if (this.state.IdUsuario == '' && mostrarNotify == true) {
            return Notify("Debes seleccionar un usuario", "warning", 1500)
        }
        if (mostrarNotify) {
            try {
                const response = await fetch(`/api/turnos/turnosCaj/${IdCaja}/${this.state.fechaBusquedaInicio}/${this.state.fechaBusquedaFin}/${this.state.IdUsuario}`);
                const data = await response.json();
                this.setState({
                    dataTur: data
                })
                if (data.turnos != 0) {
                    const logoP = loadLogoByRUC(data.turnos[0].Ruc, "logo");
                    const logo = await logoP;
                    this.setState({
                        mostrarTurno: false,
                        logoUrl: logo.src
                    })
                } else {
                    this.setState({
                        mostrarTurno: true,
                        logoUrl: ''
                    })
                    return Notify("No se han encontrado turnos, por favor revise los parámetros de búsqueda", "warning", 3500)
                }
            } catch (error) {
                this.setState({loading: false, error: error})
            }
        }
    }

    obtenerMovimientos = async (IdTurno) => {
        this.setState({loading: true, error: null})
        try {
            const response = await fetch(`/api/turnos/movimientosTurno/${IdTurno}`);
            const data = await response.json();
            if (data.movCajas.length === 0) {
                this.setState({
                    loading: true,
                    data: data,
                    PDF: true
                })
            } else {
                this.setState({
                    loading: false,
                    data: data,
                    PDF: false
                })
                await this.FormateoDeDatos(this.state.data.movCajas)
            }

        } catch (error) {
            this.setState({loading: false, error: error})
        }
    }

    FormateoDeDatos = async (movimientos) => {
        for (let i = 0; i < movimientos.length; i++) {
            movimientos[i].Monto = 'S/.' + movimientos[i].Monto.toLocaleString("en-GB", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            })
        }
        this.setState(this.state.data)
    }

    handleOpenModal = () => {
        this.setState({
            modalIsOpen: true
        })
    }

    handleCloseModal = () => {
        this.setState({
            modalIsOpen: false
        })

    }

    handleClickNuevo = (e) => {
        const {name, value} = e.target
        this.setState({
            modalIsOpen: true,
            [name]: value,
            PDF: false,

        })
    }

    handleChangeCaja = (e) => {
        this.setState({
            IdCaja: e.target.value
        })
        if (e.target.value == 0) {
            this.setState({
                IdTurno: 0
            })
        }
        this.setState({
            mostrarTurno: true
        })
        this.limpiarData()

    }

    handleChangeUsuario = async (e) => {
        const {name, value} = e.target
        this.setState({
            [name]: value,
            PDF: true,
            IdTurno: 0,
            mostrarTurno: true
        })
        this.limpiarData()
    }

    handleChangeTurno = (e) => {
        const {name, value} = e.target
        this.setState({
            [name]: value,
            PDF: true
        })
        if (e.target.value != 0) {
            this.setState({
                mostrarTurno: false,
            })
            this.obtenerMovimientos(e.target.value)
        } else if (e.target.value == 0) {
            this.obtenerMovimientos(0);
        }
    }

    handleChangeFechaBusqueda = async (e) => {
        const {name, value} = e.target
        this.setState({
            [name]: value,
            PDF: true,
            IdTurno: 0,
            mostrarTurno: true,
        })
        this.limpiarData()
    }

    ToDay = () => {
        let today = new Date();
        let hoy = ''.concat(today.getFullYear())
        if ((today.getMonth() + 1) < 10) {
            hoy = hoy.concat('-0', (today.getMonth() + 1))
        } else {
            hoy = hoy.concat('-', (today.getMonth() + 1))
        }
        if ((today.getDate()) < 10) {
            hoy = hoy.concat('-0', (today.getDate()))
        } else {
            hoy = hoy.concat('-', (today.getDate()))
        }
        return hoy;
    }

    handleSavePDF = async () => {

        let doc = new jsPDF({});

        var pageHeight =
            doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
        var pageWidth =
            doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
        doc.setFontSize(13);


        const logoP = loadLogoByRUC(this.state.dataTur.turnos[0].Ruc, "logo"); //Cambiar por Files/Logos
        const logo = await logoP;
        doc.addImage(logo, "JPEG", 5, 5, 60, 15);

        const turnDetalle = this.state.dataTur.turnos.filter((obj) => {
            return obj.IdTurnoCaja == this.state.IdTurno
        })

        doc.text(`INFORMACIÓN DEL TURNO`, 75, 25);
        doc.line(74, 26, 137, 26);

        doc.setFontSize(11);
        doc.text(`Usuario: ${this.state.data.movCajas[0].Usuario} `, 9, 34);
        doc.text(`Fecha: ${moment(turnDetalle[0].FechaInicio).format("DD-MM-YYYY")}`, pageWidth - 57, 34);
        doc.text(`Observación: ${turnDetalle[0].Observacion}`, 9, 40);

        doc.setFontSize(13);
        doc.text(`MOVIMIENTOS DEL TURNO`, 75, 48);
        doc.line(74, 49, 137, 49);


        doc.autoTable({
            body: this.state.data.movCajas,
            bodyStyles: {fontSize: 10},
            headStyles: {fontSize: 11},
            startY: 55,
            margin: {
                right: 10,
                left: 10,
                bottom: 10
            },
            styles: {
                overflow: "linebreak",
                lineWidth: 0.1,
                tableWidth: "auto",
                cellWidth: "auto",
                halign: "center"
            },
            PageBreak: "avoid",
            columns: [
                {header: 'FECHA', dataKey: 'FechaHora'},
                {header: 'MONTO', dataKey: `Monto`},
                {header: 'TIPO', dataKey: 'Tipo'},
                {header: 'OBSERVACION', dataKey: 'Observacion'},
                {header: 'SALDO', dataKey: 'Saldo'},
                {header: 'SUPERVISOR', dataKey: 'Supervisor'},
            ],
            theme: "plain"
        });

        doc.setFontSize(10);
        doc.setFontType("italic");
        doc.text("Contatrib ERP", pageWidth - 7, pageHeight - 7, "right");

        let nombreArchivo = `${this.ToDay()}` + "-Movimientos";
        doc.autoPrint(); //Imprimir
        window.open(doc.output("bloburl"), "_blank");
        doc.save(nombreArchivo + ".pdf");
    }

    fechaFin = (fecha) => {
        if (fecha == null) {
            return "En curso"
        } else {
            return <Moment format="MMMM Do YYYY, h:mm:ss a">{fecha}</Moment>
        }
    }

    onTipoPagoCheck(e) {
        let tiposPago = [...this.state.tiposPago];
        tiposPago.forEach(t => {
            if (String(t.IdTipoPago) === String(e.target.value))
                t.checked = !t.checked
        });
        this.setState({tiposPago: tiposPago});
    }

    async onClickGenerarReport(e) {
        let tiposPago = [...this.state.tiposPago];
        let idsTipoPago = tiposPago.filter(t => t.checked).map(t => t.IdTipoPago).join(',');
        if (idsTipoPago.length && this.state.IdTurno !== 0) {

            this.setState({isLoadingReporte: true});

            let objReporte = {};

            objReporte.totalBolRealizada = await this.getTotalByComprobante(BOLETA, idsTipoPago, ESTADO_VENTA.PROCESADA);
            objReporte.totalFactRealizada = await this.getTotalByComprobante(FACTURA, idsTipoPago, ESTADO_VENTA.PROCESADA);

            objReporte.totalBolAnulada = await this.getTotalByComprobante(BOLETA, idsTipoPago, ESTADO_VENTA.ANULADA);
            objReporte.totalFactAnulada = await this.getTotalByComprobante(BOLETA, idsTipoPago, ESTADO_VENTA.ANULADA);

            objReporte.movIngresos = await this.getTotalByMovCajas(TIPO_MOV_CAJA.ENTRADA);
            objReporte.movSalidas = await this.getTotalByMovCajas(TIPO_MOV_CAJA.SALIDA);

            objReporte.totalAnuladas = objReporte.totalBolAnulada + objReporte.totalFactAnulada;

            console.log(objReporte);

            this.setState({isLoadingReporte: false, datosReporte: {...objReporte}});

        } else {
            Notify("Debe seleccionar un tipo de documento o un turno.", "warning", 1500)
        }
    }

    async getTotalByComprobante(idTipoDoc, idsTipoPago, estado) {
        let queryParams =
            `idsTipoPago=${idsTipoPago}&
            fechaInicial=${this.state.fechaBusquedaInicio}&
            fechaFinal=${this.state.fechaBusquedaFin}&
            idTurnoCaja=${this.state.IdTurno}&
            idTipoDoc=${idTipoDoc}&
            estado=${estado}            
            `.replace(/\s/g, "");
        let response = await fetch(`/api/turnos/total-ventas?${queryParams}`);
        let resJson = await response.json();
        return resJson.total;
    }

    async getTotalByMovCajas(tipoMov) {
        let queryParams = `
        idTurnoCaja=${this.state.IdTurno}&
        tipoMov=${tipoMov}&
        fechaInicial=${this.state.fechaBusquedaInicio}&
        fechaFinal=${this.state.fechaBusquedaFin}
        `.replace(/\s/g, "");
        let response = await fetch(`/api/turnos/total-mov-caja?${queryParams}`);
        return await response.json();
    }

    onBtnInformacionClick(e, tipoMov) {
        const {name, value} = e.target
        console.log(this.state.datosReporte);
        let movsCaja = tipoMov === TIPO_MOV_CAJA.SALIDA ? this.state.datosReporte.movSalidas.movsCaja :
            this.state.datosReporte.movIngresos.movsCaja;

        this.setState({
            modalIsOpen: true,
            [name]: value,
            PDF: false,
            data: {
                movCajas: movsCaja
            }
        })
    }


    render() {

        let turnDetalle = ""
        if (this.state.dataTur.turnos.length != 0) {
            turnDetalle = this.state.dataTur.turnos.filter((obj) => {
                return obj.IdTurnoCaja == this.state.IdTurno
            })
        }

        return (
            <React.Fragment>
                <div className="contenedorAbsoluto">
                    <div className="turnosBotones">
                        <BotonCancelar2
                            onClick={() => this.props.history.goBack()}
                            className="ml-4 mb-2 mt-2"
                        />
                        <div className="turnosBotonesCargarImprimir">
                            <div className="buttonDivPDF">
                                <button hidden={this.state.PDF} title="Guardar PDF"
                                        className="btnPDFTurnos btn btn-danger" onClick={this.handleSavePDF}><i
                                    className="fas fa-file-pdf"></i></button>
                            </div>
                            <BotonLetras className="ml-4 mr-4 mt-2 mb-2"
                                         onClick={() => {
                                             this.obtenerTurnos(this.state.IdCaja, true)
                                         }}
                            >
                                Cargar Turnos
                            </BotonLetras>
                        </div>
                    </div>
                    <div className="turnosBusqueda">
                        <div className="turnoBusquedaItem">
                            <b style={{color: "red", marginRight: '7px'}}>* </b> Inicio:
                            <input required
                                   name="fechaBusquedaInicio"
                                   className="input__lineaTurnos"
                                   onChange={this.handleChangeFechaBusqueda}
                                   defaultValue={this.state.fechaBusquedaInicio}
                                   type="date"
                                   max={this.ToDay()}/>
                        </div>
                        <div className="turnoBusquedaItem">
                            <b style={{color: "red", marginRight: '7px'}}>* </b> Cierre:
                            <input required
                                   name="fechaBusquedaFin"
                                   className="input__lineaTurnos ml-2"
                                   onChange={this.handleChangeFechaBusqueda}
                                   defaultValue={this.state.fechaBusquedaFin}
                                   type="date"
                                   min={this.state.fechaBusquedaInicio == '' ? this.ToDay(new Date()) : this.state.fechaBusquedaInicio}
                                   max={this.ToDay()}
                            />
                        </div>
                    </div>
                    <div className="turnosBusqueda">
                        <div className="turnoBusquedaItem">
                            <b style={{color: "red", marginRight: '7px'}}>* </b> Cajas:
                            <select required className="input__lineaTurnos" name="IdCaja"
                                    onChange={this.handleChangeCaja} defaultValue={this.state.IdCaja}>
                                <option defaultValue value={0}>Seleccionar Caja</option>
                                {
                                    this.state.dataCaj.cajasSucursal.map((obj) => {
                                        return <option key={obj.IdCaja} value={obj.IdCaja}>{obj.Nombre}</option>
                                    })}
                            </select>
                        </div>
                        <div className="turnoBusquedaItem">
                            <b style={{color: "red", marginRight: '7px'}}>* </b> Usuario:
                            <select required className="input__lineaTurnos" name="IdUsuario"
                                    onChange={this.handleChangeUsuario} defaultValue={this.state.IdUsuario}
                                    aria-haspopup="true" aria-expanded="false">
                                <option defaultValue value={0}>Seleccionar Usuario</option>
                                {this.state.dataUser.usuariosSucursal.map((obj) => {
                                    return <option key={obj.IdUsuario} value={obj.IdUsuario}>{obj.Usuario}</option>
                                })}
                            </select>

                        </div>
                    </div>
                    <div className='contendorInfo' hidden={this.state.mostrarTurno}>
                        <div className="turnosBusqueda">
                            <div className="Infotexto">
                                <b style={{color: "red", marginRight: '7px'}}>* </b> Turnos:
                            </div>
                            <div className="Infoselect">
                                <select required className="input__lineaTurnos" name="IdTurno"
                                        onChange={this.handleChangeTurno} value={this.state.IdTurno}
                                        aria-haspopup="true" aria-expanded="false">
                                    <option defaultValue value={0}>Seleccionar Turno</option>
                                    {this.state.dataTur.turnos.map((obj) => {
                                        if (obj.FechaFin !== null) {
                                            return <option key={obj.IdTurnoCaja}
                                                           value={obj.IdTurnoCaja}>Apertura: {obj.FechaInicio} -
                                                Cierre: {obj.FechaFin}</option>
                                        } else {
                                            return <option key={obj.IdTurnoCaja}
                                                           value={obj.IdTurnoCaja}>Apertura: {obj.FechaInicio} - Cierre:
                                                Turno en curso</option>
                                        }
                                    })}
                                </select>
                            </div>
                        </div>
                        <div className="row mt-5">
                            {
                                this.state.tiposPago.map((t, i) => (
                                    <div key={`div_tp_${i}`} className="col-auto">
                                        <label>{t.Nombre}</label>
                                        <input key={`tp_${i}`} type="checkbox" checked={t.checked} value={t.IdTipoPago}
                                               onChange={this.onTipoPagoCheck}/>
                                    </div>
                                ))
                            }
                            <div className="col-auto">
                                <BotonLetras onClick={this.onClickGenerarReport} disabled={this.state.isLoadingReporte}>
                                    {this.state.isLoadingReporte ? "Cargando" : "Generar reporte"}
                                </BotonLetras>
                            </div>
                        </div>
                    </div>

                    {
                        Object.keys(this.state.datosReporte).length ?
                            (<div className="row mt-4" style={{width: "80%"}}>
                                <div className="col-9">
                                    <table className="table table-hover">
                                        <thead>
                                        <tr>
                                            <th>Boleta</th>
                                            <th>Factura</th>
                                            <th>Ventas anuladas</th>
                                            <th>Total de ingresos</th>
                                            <th>Total de egresos</th>
                                        </tr>
                                        </thead>
                                        <tbody>
                                        <tr>
                                            <td>
                                                {this.state.datosReporte.totalBolRealizada ?? "---"}
                                            </td>
                                            <td>
                                                {this.state.datosReporte.totalFactRealizada ?? "---"}
                                            </td>
                                            <td>
                                                {this.state.datosReporte.totalAnuladas ?? "---"}
                                            </td>
                                            <td>
                                                {this.state.datosReporte.movIngresos.total ?? "---"}
                                                {this.state.datosReporte.movIngresos.total ?
                                                    <BotonInformacion
                                                        onClick={(e) => this.onBtnInformacionClick(e, TIPO_MOV_CAJA.ENTRADA)}/> : ""}
                                            </td>
                                            <td>
                                                {this.state.datosReporte.movSalidas.total ?? "---"}
                                                {this.state.datosReporte.movSalidas.total ?
                                                    <BotonInformacion
                                                        onClick={(e) => this.onBtnInformacionClick(e, TIPO_MOV_CAJA.SALIDA)}/> : ""}

                                            </td>
                                        </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <div className="col-3">
                                    <table>
                                        <tbody>
                                        <tr>
                                            <td>Total en caja S./</td>
                                            <td>
                                                {
                                                    this.state.datosReporte.totalBolRealizada +
                                                    this.state.datosReporte.totalFactRealizada -
                                                    this.state.datosReporte.totalAnuladas +
                                                    this.state.datosReporte.movIngresos.total -
                                                    this.state.datosReporte.movSalidas.total
                                                }
                                            </td>
                                        </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>) : null
                    }

                    <Modal isOpen={this.state.modalIsOpen} onClose={this.handleCloseModal} title="DETALLES">
                        <ListMovimientos state={{
                            btnVerDetallesMov: false,
                            data: {
                                movCajas: this.state.data.movCajas || []
                            }
                        }}/>
                    </Modal>


                    {/*<div className='contendorInfoDetallesLogo'>*/}
                    {/*    <div className='contendorInfoDetalles'>*/}
                    {/*        <b className='ml-3 mt-2'>DETALLES DEL TURNO</b>*/}
                    {/*        <div className="ml-4 mt-1">*/}
                    {/*            <b className="ml-2">Fecha y hora de Inicio: </b>*/}
                    {/*            <div className="ml-2">*/}
                    {/*                <label>*/}
                    {/*                    {turnDetalle.length != 0 ? this.fechaFin(turnDetalle[0].FechaInicio) : ""}*/}
                    {/*                </label>*/}
                    {/*            </div>*/}
                    {/*        </div>*/}
                    {/*        <div className="ml-4 mt-1">*/}
                    {/*            <b className="ml-2">Fecha y hora de Cierre: </b>*/}
                    {/*            <div className="ml-2">*/}
                    {/*                <label>*/}
                    {/*                    {turnDetalle.length != 0 ? this.fechaFin(turnDetalle[0].FechaFin) : ""}*/}
                    {/*                </label>*/}
                    {/*            </div>*/}
                    {/*        </div>*/}

                    {/*        <div className="ml-4 mt-1">*/}
                    {/*            <b className="ml-2">Observación: </b>*/}
                    {/*            <div className="ml-2">*/}
                    {/*                <label>*/}
                    {/*                    {turnDetalle.length != 0 ? turnDetalle[0].Observacion == '' ? "No hubo observaciones" : turnDetalle[0].Observacion : ""}*/}
                    {/*                </label>*/}
                    {/*            </div>*/}
                    {/*        </div>*/}
                    {/*    </div>*/}
                    {/*    <img className="mt-3 " style={{width: '100%'}} src={this.state.logoUrl}></img>*/}
                    {/*</div>*/}


                    {/*<div className='contendorInfoTablaDetalles'>*/}
                    {/*    <div className="contendorInfoTabla">*/}
                    {/*        <ListMovimientos*/}
                    {/*            state={this.state}*/}
                    {/*            handleClickNuevo={this.handleClickNuevo}*/}
                    {/*            handleCloseModal={this.handleCloseModal}*/}
                    {/*            handleOpenModal={this.handleOpenModal}*/}
                    {/*        />*/}

                    {/*    </div>*/}
                    {/*    <div className='contendorInfoDetallesLogo'>*/}
                    {/*        <div className='contendorInfoDetalles'>*/}
                    {/*            <b className='ml-3 mt-2'>DETALLES DEL TURNO</b>*/}
                    {/*            <div className="ml-4 mt-1">*/}
                    {/*                <b className="ml-2">Fecha y hora de Inicio: </b>*/}
                    {/*                <div className="ml-2">*/}
                    {/*                    <label>*/}
                    {/*                        {turnDetalle.length != 0 ? this.fechaFin(turnDetalle[0].FechaInicio) : ""}*/}
                    {/*                    </label>*/}
                    {/*                </div>*/}
                    {/*            </div>*/}
                    {/*            <div className="ml-4 mt-1">*/}
                    {/*                <b className="ml-2">Fecha y hora de Cierre: </b>*/}
                    {/*                <div className="ml-2">*/}
                    {/*                    <label>*/}
                    {/*                        {turnDetalle.length != 0 ? this.fechaFin(turnDetalle[0].FechaFin) : ""}*/}
                    {/*                    </label>*/}
                    {/*                </div>*/}
                    {/*            </div>*/}

                    {/*            <div className="ml-4 mt-1">*/}
                    {/*                <b className="ml-2">Observación: </b>*/}
                    {/*                <div className="ml-2">*/}
                    {/*                    <label>*/}
                    {/*                        {turnDetalle.length != 0 ? turnDetalle[0].Observacion == '' ? "No hubo observaciones" : turnDetalle[0].Observacion : ""}*/}
                    {/*                    </label>*/}
                    {/*                </div>*/}
                    {/*            </div>*/}
                    {/*        </div>*/}
                    {/*        <img className="mt-3 " style={{width: '100%'}} src={this.state.logoUrl}></img>*/}
                    {/*    </div>*/}
                    {/*</div>*/}

                </div>
            </React.Fragment>
        )
    }
}

export default turnosDetalle;
