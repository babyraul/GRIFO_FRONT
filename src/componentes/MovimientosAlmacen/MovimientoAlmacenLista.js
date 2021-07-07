import React from 'react';
import PageLoading from '../PageLoading';
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from 'match-sorter';
import Modal from '../clientes/ClienteModal';
import MovimientoAlmacenEditar from './MovimientoAlmacenEditar';
import {
    BotonEditar,
    BotonDelete,
    BotonAdd,
    BotonProcesarPequeno,
    BotonPDFpequeno
} from '../Plantillas/Botones';
import swal from "sweetalert";
import ModalPDF from '../Compras/Reportes/modalPDF';
import VisorPDF from '../Compras/Reportes/visorPDF'
import ReporteMA from './Reportes/RptMA'
import "../Plantillas/Estilos.css"
import Notify from "../Notify";
import moment from "moment";
import ReactExport from "react-data-export";
import {COD_TIPO_AFECTACION, decimalAdjust, OTROS, TIPOS_DOC_SUNAT} from "../../Global";

const ExcelFile = ReactExport.ExcelFile;
const ExcelSheet = ReactExport.ExcelFile.ExcelSheet;

class MovimientoAlmacenLista extends React.Component {

    constructor(props) {
        super(props)
        this.state = {
            buscar: "",
            modalIsOpen: false,
            modalIsOpenPDF: false,
            accion: '',
            nroMA_Seleccionado: '',
            loading: true,
            error: null,
            dataLista: [],
            itemmovimientoalmacen: {
                idmovimientoalmacen: null,
                nroserie: '',
            },
            itemproveedor: {
                nomproveedor: '',
                idproveedor: null,
            },
            cabma: {},
            detma: [],
            fechaInicio: moment(new Date()).format('YYYY-MM-DD'),
            fechaFin: moment(new Date()).format('YYYY-MM-DD'),
            dataExcel: this.getDataMovsExportExcel([]),
            totalConComprobante: 0,
            totalSinComprobante: 0,
            sucursales: [],
            almacen: {},
            idSucursal: 0,
            IdAlmacen: 0,
            idMovAlmacen: 0,
            FiltrarSucursal: false,
            user: {},
            extImg: 'png',
        }
        this.onFechaInicioChange = this.onFechaInicioChange.bind(this);
        this.onFechaFinChange = this.onFechaFinChange.bind(this);
        this.loadMovsAlmacenHandler = this.loadMovsAlmacenHandler.bind(this);
        this.onChangeSucursal = this.onChangeSucursal.bind(this);
        this.getIdAlmacen = this.getIdAlmacen.bind(this);
    }

    componentDidMount() {
        this.inicio();
    }

    inicio = async () => {
        this.DatosUser();
        // await this.getSucursales();
    }

    async DatosUser() {
        try {
            const response = await fetch(`/api/configFactElectronica/User`);
            const data = await response.json();
            this.setState({
                idSucursal: data.objuser.IdSucursal,
                IdAlmacen: data.objuser.IdSucursal,
                user: data.objuser,
                extImg: data.extImg
            })
            await this.ValidarRol()
        } catch (error) {
        }
    }

    async ValidarRol() {
        try {
            const response = await fetch(`/api/configFactElectronica/ChangeSucursal`);
            const data = await response.json();
            this.setState({
                FiltrarSucursal: true
            })
        } catch (error) {
            this.setState({
                FiltrarSucursal: false
            })
        }
        await this.getSucursales();
    }

    handleChangeAlmacenes = async (e) => {
        this.setState({
            IdAlmacen: e.target.value,
        });
        this.listaMovimientosAlmacenPorAlmacen(e.target.value);
    };

    handleClickNuevo = async (e) => {
        window.sessionStorage.removeItem('idMovAlmacen');
        this.setState({
            modalIsOpen: true,
            swPrincipal: 1,
            accion: 'Nuevo',
        })
    }

    cambiarAccion = (a) => {
        this.setState({
            accion: a
        })
    }

    handleClickEditar = async (reg) => {
        this.setState({
            modalIsOpen: true,
            swPrincipal: 1,
            accion: 'Editar',
            itemmovimientoalmacen: {
                idmovimientoalmacen: reg.IdMovimientoAlmacen,
                nroserie: reg.Numero,
            },
            idMovAlmacen: reg.IdMovimientoAlmacen
        })
    }

    crearOrdenCompra = async () => {
        try {
            const config = {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    IdOrdenCompra: '1',
                    FechaRegistro: null,
                    FechaEmision: null,
                    FechaEntrega: null,
                    Serie: null,
                    Numero: null,
                    IdMoneda: null,
                    TipoCambio: null,
                    IdUsuario: null,
                    IdSucursal: '1',
                    Estado: 'Por Procesar',
                    IdAlmacen: null,
                    Glosa: null,
                    IdProveedor: null,
                })
            };
            const response = await fetch(`/api/ordenescompra/add/`, config);
            const rpta = await response.json();
            this.setState({
                itemordencompra: {
                    idordencompra: rpta[0][0][0].estado
                },
                idMovAlmacen: rpta[0][0][0].estado
            })
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    };

    listaMovimientosAlmacenPorAlmacen = async (id) => {
        this.setState({loading: true, error: null});
        try {
            const response = await fetch(`/api/movimientosalmacen/list/${id || "0"}/${this.state.fechaInicio}/${this.state.fechaFin}`);
            const data = await response.json();

            const movsOtros = data[1].filter(m => String(m.CodTipoDocSunat) === String(TIPOS_DOC_SUNAT.OTROS))

            const total = this.calcularTotal([...data[1]])
            const totalOtros = this.calcularTotal(movsOtros);

            const newData = await this.calcularOperacionesDeAfectacion(data)

            this.setState({
                loading: false,
                dataLista: newData,
                dataExcel: this.getDataMovsExportExcel([...newData[1]]),
                totalConComprobante: Number(total - totalOtros),
                totalSinComprobante: Number(totalOtros)
            });
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    }

    async calcularOperacionesDeAfectacion(data) {
        let newData = [...data];
        for (let i = 0; i < newData[1].length; i++) {
            let mtoIfafectoBonificacion = await this.fetchMonto(newData[1][i].IdMovimientoAlmacen, COD_TIPO_AFECTACION.INAFECTO_BONIFICACION);
            let mtoIfafectoOnerosa = await this.fetchMonto(newData[1][i].IdMovimientoAlmacen, COD_TIPO_AFECTACION.INAFECTO_ONEROSA);

            let mtoExoneradoGratuito = await this.fetchMonto(newData[1][i].IdMovimientoAlmacen, COD_TIPO_AFECTACION.EXONERADO_GRATUITO);
            let mtoExoneradoOnerosa = await this.fetchMonto(newData[1][i].IdMovimientoAlmacen, COD_TIPO_AFECTACION.EXONERADO_ONEROSA);

            newData[1][i]['totalInafectos'] = Number((Number(mtoIfafectoBonificacion) + Number(mtoIfafectoOnerosa)).toFixed(6));
            newData[1][i]['totalExoneradas'] = Number((Number(mtoExoneradoGratuito) + Number(mtoExoneradoOnerosa)).toFixed(6));

            let tmpTotal = Number(newData[1][i]['Total']) - (newData[1][i]['totalInafectos'] + newData[1][i]['totalExoneradas'])
            let base = tmpTotal / 1.18;
            let igv = base * 0.18;
            newData[1][i]['Total'] = base + igv + newData[1][i]['totalExoneradas'] + newData[1][i]['totalInafectos'];
        }
        return newData;
    }

    async fetchMonto(idMov, codTipo) {
        let res = await fetch(`/api/movimientosalmacen/sum-movs-tipo-afectacion/${idMov}/${codTipo}`)
        let data = await res.json()
        return data[0][0].total === null ? 0 : data[0][0].total;
    }

    calcularTotal(datos) {
        return datos.map(m => Number(m.Total)).reduce((a, b) => a + b, 0);
    }

    handleInput = (e) => {
        this.setState({
            buscar: e.target.value,
        });
    }

    ClickAnularMA = (reg) => {
        swal({
            title: 'Cuidado...! ',
            text: `Desea Anular el registro Nro: ${reg.Numero}?`,
            icon: 'error',
            buttons: [
                'No',
                'Si'
            ],
        }).then((isConfirm) => {
            if (isConfirm) {
                this.anularMA(reg);
            }
        })
    }

    anularMA = async (reg) => {
        try {
            const config = {
                method: 'PUT',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    IdMovimientoAlmacen: reg.IdMovimientoAlmacen,
                    Estado: 'Anulado',
                })
            };
            const res = await fetch(`/api/movimientosalmacen/actualizarestado/`, config);
            const rpta = await res.json();

            if (rpta.respuesta === 'Ok') {
                await this.listaMovimientosAlmacenPorAlmacen(this.state.IdAlmacen);
                swal({
                    title: 'Atención..!',
                    text: `Se Anuló correctamente...`,
                    icon: 'success'
                })
            } else {
                swal({
                    title: 'Atención..!',
                    text: `Error al Anular el Movimiento de Almacén...`,
                    icon: 'error'
                })
            }

        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    }

    ClickProcesarMA = (reg) => {
        swal({
            title: 'Atención...! ',
            text: `Está seguro de Procesar?`,
            icon: 'info',
            buttons: [
                'No',
                'Si'
            ],
        }).then((isConfirm) => {
            if (isConfirm) {
                this.ProcesarMA(reg)
            } else {
                swal({
                    title: 'No hacer nada'
                })
            }
        })
    }

    ProcesarMA = async (reg) => {
        try {
            const config = {
                method: 'PUT',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    IdMovimientoAlmacen: reg.IdMovimientoAlmacen,
                    IdTipoStock: parseInt(reg.IdTipoDocumentoSunat) == 1 ? 2 : 1, //IdTipoDocumentoSunat = 1 vale de retiro
                    IdTipoMovimientoAlmacen: reg.IdTipoMovimientoAlmacen,
                })
            };
            const res = await fetch(`/api/movimientosalmacen/actualizarstocks/`, config);
            const rpta = await res.json();

            if (rpta[0][0][0].estado === 'Actualizado') // actualizó correctamente
            {
                await this.listaMovimientosAlmacenPorAlmacen(this.state.IdAlmacen);
                swal({
                    title: 'Atención..!',
                    text: `Se procesó correctamente...`,
                    icon: 'success'
                })
            } else {
                swal({
                    title: 'Atención..!',
                    text: `Error al Procesar el Movimiento de Almacèn...`,
                    icon: 'error'
                })
            }

        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }


    }

    handleOpenModal = (e) => {
        this.setState({
            modalIsOpen: true,
            accion: 'Nuevo',
            itemproveedor: {
                ...this.state.itemproveedor,
                nomproveedor: e.target.value,
                idproveedor: e.target.id,
            }
        })
    }

    handleCloseModal = (e) => {
        window.sessionStorage.removeItem('idMovAlmacen');
        this.setState({
            modalIsOpen: false
        })
    }

    handleCloseModalPDF = (e) => {
        this.setState({
            modalIsOpenPDF: false
        })
    }

    handleOpenModalPDF = async (reg) => {
        await this.cabeceraMA(reg.IdMovimientoAlmacen)
        await this.detalleMA(reg.IdMovimientoAlmacen)
        this.setState({
            modalIsOpenPDF: true,
            nroMA_Seleccionado: reg.Numero,
            itemmovimientoalmacen: {
                idmovimientoalmacen: reg.IdMovimientoAlmacen,
                nroserie: reg.Numero,
            },
        })
    }

    acciones(f) {
        return (
            <div align="center">
                <div className='mr-1'>
                    <button id={f.value} value={f.original.RazonSocial} onClick={this.handleOpenModal}
                            className="btn btn-outline-primary fas fa-eye"
                            title="Ver"/>

                </div>
                <div className='mr-1'>
                    <button id={f.value} value={f.original.RazonSocial} onClick={this.handleOpenModal}
                            className="btn btn-outline-danger fas fa-eye"
                            title="Anular"
                    />
                </div>
            </div>
        )
    }

    cabeceraMA = async (idma) => {
        try {
            const response = await fetch(`/api/movimientosalmacen/item/${idma}`);
            const regma = await response.json();
            this.setState({
                cabma: regma[1][0]
            })
            console.log("cabecera", this.state.cabma)

        } catch (error) {
            console.error(error);
        }
    }

    detalleMA = async (idma) => {
        try {
            const response = await fetch(`/api/movimientosalmacen/detallema/${idma}`);
            const data = await response.json();
            this.setState({
                detma: data[1]
            })

        } catch (error) {
            console.error(error);
            return null
        }
    }

    getDataMovsExportExcel(dataSet) {
        return [
            {
                columns: [
                    {
                        title: "Estado",
                        width: {wpx: 100}
                    },
                    {
                        title: "Tipo",
                        width: {wpx: 100}
                    },
                    {
                        title: "Código",
                        width: {wpx: 100}
                    },
                    {
                        title: "Fecha de movimiento",
                        width: {wpx: 100}
                    },
                    {
                        title: "Número Doc.",
                        width: {wpx: 100}
                    },
                    {
                        title: "Tipo de Doc.",
                        width: {wpx: 100}
                    },
                    {
                        title: "Proveedor",
                        width: {wpx: 100}
                    },
                    {
                        title: "Total Inafectas",
                        width: {wpx: 100}
                    },
                    {
                        title: "Total Exoneradas",
                        width: {wpx: 100}
                    },
                    {
                        title: "Total",
                        width: {wpx: 100}
                    },
                    {
                        title: "Transacción",
                        width: {wpx: 150}
                    },
                    {
                        title: "Descripción",
                        width: {wpx: 300}
                    }
                ],

                data: dataSet.map(row => {
                    return [
                        {
                            value: row.Estado,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.NomTipoMovimiento,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.Numero,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.FechaMovimiento,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.NroDocumentoSunat,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.DescTipoDocSunat,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.RazonSocial || "",
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.totalInafectos,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.totalExoneradas,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.Total,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.NomTipoTransaccion,
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        },
                        {
                            value: row.Glosa || "",
                            style: {
                                fill: {patternType: "solid", fgColor: {rgb: "F6F8FA"}}
                            }
                        }
                    ];
                })
            }
        ];
    }

    onFechaInicioChange(e) {
        this.setState({
            fechaInicio: e.target.value
        })
    }

    onFechaFinChange(e) {
        this.setState({
            fechaFin: e.target.value
        })
    }

    loadMovsAlmacenHandler(e) {
        let idAlmacen = Object.keys(this.state.almacen).length ? this.state.almacen.IdSucursal : this.state.IdAlmacen;
        const fechasCorrectas = this.state.fechaInicio.length && this.state.fechaFin.length && idAlmacen;
        if (!fechasCorrectas && !moment(this.state.fechaInicio).isAfter(this.state.fechaFin))
            Notify("Las fechas ingresadas son incorrectas", 'error')
        else
            this.listaMovimientosAlmacenPorAlmacen(idAlmacen);
    }

    async getSucursales() {
        const response = await fetch("/api/configFactElectronica/SucursalEmpresa");
        const data = await response.json();
        let idSucursal = this.state.FiltrarSucursal ? data[0].IdSucursal : this.state.idSucursal;
        let almacen = await this.getAlmacen(idSucursal)
        await this.listaMovimientosAlmacenPorAlmacen(almacen.IdAlmacen);
        this.setState({
            sucursales: data,
            almacen: almacen,
            loading: false,
            IdAlmacen: almacen.IdAlmacen
        })
    }

    async getAlmacen(idSucursal) {
        const response = await fetch(`/api/almacenes/AlmacenBySucursal?idSucursal=${idSucursal}`);
        const data = await response.json();
        return data.results[0];
    }

    async onChangeSucursal(e) {
        let idSucursal = e.target.value;
        let almacen = await this.getAlmacen(idSucursal);
        this.setState({almacen: almacen, idSucursal: idSucursal, IdAlmacen: almacen.IdAlmacen})
    }

    getIdAlmacen() {

    }

    render() {
        if (this.state.error) {
            return `Error: ${this.state.error.message}`;
        }

        if (this.state.loading)
            return <PageLoading/>;

        return (
            <div className="m-5">
                <div className="row">

                    <div className="col-sm-6">
                        {this.state.FiltrarSucursal ? (
                            <>
                                <label htmlFor="sucursales">Seleccione una sucursal</label>
                                <select value={this.state.idSucursal} name="sucursales" id="sucursales" className="ml-3"
                                        onChange={this.onChangeSucursal}>
                                    {[...this.state.sucursales].map((s, i) => (
                                        <option key={i} value={s.IdSucursal}>{s.Nombre}</option>))}
                                </select>
                            </>
                        ) : (<label>{this.state.user.sucursal.Nombre || "Sucursal del usuario en sesión"}</label>)}
                    </div>

                    <div className="col-sm-6 mt-4">

                        <div className="row justify-content-end">
                            <BotonAdd
                                title="Nuevo Movimiento"
                                type="button"
                                onClick={this.handleClickNuevo}>
                            </BotonAdd>

                            <ExcelFile
                                element={
                                    <button className="boton__verdeOscuro ml-3">
                                        <i className="fas fa-file-excel"></i>
                                    </button>
                                }
                                filename="MovimientoAlmacen"
                            >
                                <ExcelSheet dataSet={this.state.dataExcel} name="MovimientosAlmacen"/>
                            </ExcelFile>
                        </div>

                    </div>

                </div>
                <div className="row mt-3">
                    <div className="col-sm-auto mt-1">
                        Rango de fechas
                    </div>
                    <div className="col-sm-auto">
                        <input onChange={this.onFechaInicioChange} type="date" name="fechaInicio"
                               className="form-control" value={this.state.fechaInicio}/>
                    </div>
                    <div className="col-sm-auto">
                        <input onChange={this.onFechaFinChange} type="date" name="fechaFin" className="form-control"
                               value={this.state.fechaFin}/>
                    </div>
                    <div className="col-sm-auto">
                        <button onClick={this.loadMovsAlmacenHandler} className="btn btn-outline-primary">Generar
                        </button>
                    </div>
                    <div className="col-sm-auto mt-1">
                        Total con comprobante: {this.state.totalConComprobante.toFixed(6)}
                    </div>
                    <div className="col-sm-auto mt-1">
                        Total sin comprobante: {this.state.totalSinComprobante.toFixed(6)}
                    </div>
                </div>
                <div className="mt-3">
                    <ReactTable
                        data={this.state.dataLista[1]}
                        filterable
                        defaultFilterMethod={(filter, row) =>
                            String(row[filter.id]) === filter.value}

                        columns={[
                            {
                                columns: [
                                    {
                                        Header: "Acciones",
                                        accessor: "IdMovimientoAlmacen",
                                        // headerClassName:'card-header bg-dark text-white',
                                        width: '230',
                                        filterable: false,
                                        Cell: (f) => {
                                            if (!f) {
                                                return null
                                            }
                                            return (
                                                <div align='rigth'>
                                                    <BotonEditar
                                                        className="mr-2"
                                                        id={f.value}
                                                        value={f.original.RazonSocial}
                                                        disabled={f.original.Estado == 'Procesado' ? true : false}
                                                        onClick={
                                                            () => {
                                                                this.handleClickEditar(f.original)
                                                            }
                                                        }
                                                        title="Editar"
                                                    />

                                                    <BotonPDFpequeno
                                                        className="mr-2"
                                                        onClick={
                                                            () => {
                                                                this.handleOpenModalPDF(f.original)
                                                            }
                                                        }
                                                        title="Descargar PDF"
                                                    />

                                                    <BotonProcesarPequeno
                                                        className="mr-2"
                                                        title="procesar"
                                                        hidden={f.original.Estado == 'Procesado' ? true : false}
                                                        onClick={
                                                            () => {
                                                                this.ClickProcesarMA(f.original)
                                                            }
                                                        }
                                                    />
                                                    <BotonDelete
                                                        id={f.value}
                                                        className="mr-2"
                                                        value={f.original.RazonSocial}
                                                        hidden={f.original.Estado == 'Procesado' ? true : false}
                                                        onClick={
                                                            () => {
                                                                this.ClickAnularMA(f.original)
                                                            }
                                                        }
                                                        title="Anular"
                                                    />

                                                    {/* <PDF/> */}
                                                </div>
                                            )
                                        },
                                    },

                                    {
                                        Header: "Estado",
                                        id: "Estado",
                                        accessor: "Estado",
                                        width: '110',
                                        Cell: row => <div style={{textAlign: "center"}}>{row.value}</div>,

                                        getProps: (state, rowInfo, column) => {
                                            return {
                                                style: {
                                                    background: rowInfo && rowInfo.row.Estado === 'Por Procesar' ? '#FEEBEB' : null,
                                                },
                                            };
                                        },
                                        filterMethod: (filter, row) => {
                                            if (filter.value === 'Todos') {
                                                return true;
                                            }
                                            if (filter.value === "Sin Procesar") {
                                                return row[filter.id] === 'Sin Procesar';
                                            }
                                            if (filter.value === "Procesado") {
                                                return row[filter.id] === 'Procesado';
                                            }
                                        },
                                        Filter: ({filter, onChange}) =>
                                            <select
                                                onChange={event => onChange(event.target.value)}
                                                style={{width: "100%"}}
                                                value={filter ? filter.value : "Todos"}

                                            >
                                                <option value="Todos">Todos</option>
                                                <option value="Sin Procesar">Sin Procesar</option>
                                                <option value="Procesado">Procesado</option>
                                            </select>
                                    },

                                    {
                                        Header: "Tipo",
                                        id: "NomTipoMovimiento",
                                        // accessor: "NroTipoDocumento",
                                        width: '80',
                                        accessor: d => d.NomTipoMovimiento,
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["NomTipoMovimiento"]}),
                                        filterAll: true,
                                        getProps: (state, rowInfo, column) => {
                                            return {
                                                style: {
                                                    background: rowInfo && rowInfo.row.Estado === 'Por Procesar' ? '#FEEBEB' : null,
                                                    textAlign: "center"
                                                },
                                            };
                                        },
                                    },

                                    {
                                        Header: "Código",
                                        id: "Numero",
                                        // accessor: "NombreCliente",
                                        width: '130',
                                        accessor: d => d.Numero,
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["Numero"]}),
                                        filterAll: true,
                                        getProps: (state, rowInfo, column) => {
                                            return {
                                                style: {
                                                    background: rowInfo && rowInfo.row.Estado === 'Por Procesar' ? '#FEEBEB' : null,
                                                },
                                            };
                                        },
                                    },

                                    {
                                        Header: "Fecha Movimiento",
                                        id: "FechaMovimiento",
                                        // accessor: "NombreCliente",
                                        width: '90',
                                        accessor: d => d.FechaMovimiento,
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["FechaMovimiento"]}),
                                        filterAll: true,
                                        getProps: (state, rowInfo, column) => {
                                            return {
                                                style: {
                                                    background: rowInfo && rowInfo.row.Estado === 'Por Procesar' ? '#FEEBEB' : null,
                                                    textAlign: "center"
                                                },
                                            };
                                        },
                                    },

                                    {
                                        Header: 'Número doc.',
                                        id: 'NroDocumentoSunat',
                                        width: '100',
                                        accessor: d => d.NroDocumentoSunat,
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["NroDocumentoSunat"]}),
                                        filterAll: true,
                                    },

                                    {
                                        Header: 'Tipo doc.',
                                        id: 'DescTipoDocSunat',
                                        width: '100',
                                        accessor: d => d.DescTipoDocSunat,
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["DescTipoDocSunat"]}),
                                        filterAll: true,
                                    },

                                    {
                                        Header: "Proveedor",
                                        id: "RazonSocial",
                                        width: '150',
                                        align: 'center',
                                        accessor: d => d.RazonSocial,
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["RazonSocial"]}),
                                        filterAll: true,
                                        getProps: (state, rowInfo, column) => {
                                            return {
                                                style: {
                                                    background: rowInfo && rowInfo.row.Estado === 'Por Procesar' ? '#FEEBEB' : null,
                                                    textAlign: "right"
                                                },
                                            };
                                        },
                                    },

                                    {
                                        Header: 'Total Inafectas',
                                        id: 'totalInafectos',
                                        width: '100',
                                        accessor: d => d['totalInafectos'],
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["totalInafectos"]}),
                                        filterAll: true,
                                    },

                                    {
                                        Header: 'Total Exoneradas',
                                        id: 'totalExoneradas',
                                        width: '100',
                                        accessor: d => d['totalExoneradas'],
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["totalExoneradas"]}),
                                        filterAll: true,
                                    },

                                    {
                                        Header: "Total",
                                        id: "Total",
                                        // accessor: "NombreCliente",
                                        width: '100',
                                        align: 'center',
                                        accessor: d => d.Total,
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["Total"]}),
                                        filterAll: true,
                                        getProps: (state, rowInfo, column) => {
                                            return {
                                                style: {
                                                    background: rowInfo && rowInfo.row.Estado === 'Por Procesar' ? '#FEEBEB' : null,
                                                    textAlign: "right"
                                                },
                                            };
                                        },
                                    },

                                    {
                                        Header: "Transacción",
                                        id: "NomTipoTransaccion",
                                        // accessor: "NombreCliente",
                                        width: '200',
                                        accessor: d => d.NomTipoTransaccion,
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["NomTipoTransaccion"]}),
                                        filterAll: true,
                                        getProps: (state, rowInfo, column) => {
                                            return {
                                                style: {
                                                    background: rowInfo && rowInfo.row.Estado === 'Por Procesar' ? '#FEEBEB' : null,
                                                },
                                            };
                                        },
                                    },

                                    {
                                        Header: "Descripción",
                                        id: "Glosa",
                                        // accessor: "NombreCliente",
                                        width: '200',
                                        accessor: d => d.Glosa,
                                        filterMethod: (filter, rows) =>
                                            matchSorter(rows, filter.value, {keys: ["Glosa"]}),
                                        filterAll: true,
                                        getProps: (state, rowInfo, column) => {
                                            return {
                                                style: {
                                                    background: rowInfo && rowInfo.row.Estado === 'Por Procesar' ? '#FEEBEB' : null,
                                                    textAlign: "center"
                                                },
                                            };
                                        },
                                    }
                                ]
                            },
                        ]}
                        defaultPageSize={10}
                        className="-striped -highlight"
                        showPageJump={false}
                        previousText='Anterior'
                        nextText='Siguiente'
                        loadingText='Cargando...'
                        noDataText='No se encontraron registros'
                        pageText='Página'
                        ofText='de'
                        rowsText='filas'
                        style={{
                            width: "100%",
                            fontSize: "15px"
                        }}
                        pageSizeOptions={[5, 10, 20, 25, 50, 100]}

                    />
                    {
                        this.state.modalIsOpen && this.state.accion === 'Editar' ?
                            <Modal isOpen={this.state.modalIsOpen} onClose={this.handleCloseModal} width='900px'
                                   title={`MODIFICAR: ${this.state.itemmovimientoalmacen.nroserie}`}>
                                <MovimientoAlmacenEditar
                                    onClose={this.handleCloseModal}
                                    cambiarAccion={this.cambiarAccion}
                                    listaMovimientosAlmacenPorAlmacen={this.listaMovimientosAlmacenPorAlmacen}
                                    accion={this.state.accion}
                                    itemmovimientoalmacen={this.state.itemmovimientoalmacen}
                                    IdAlmacen={this.state.IdAlmacen}
                                    idMovAlmacen={this.state.idMovAlmacen}
                                />
                            </Modal>
                            :
                            <Modal isOpen={this.state.modalIsOpen} onClose={this.handleCloseModal} width='900px'
                                   title="Nuevo Movimiento de Almacen">
                                <MovimientoAlmacenEditar
                                    onClose={this.handleCloseModal}
                                    cambiarAccion={this.cambiarAccion}
                                    listaMovimientosAlmacenPorAlmacen={this.listaMovimientosAlmacenPorAlmacen}
                                    accion={this.state.accion}
                                    itemmovimientoalmacen={this.state.itemmovimientoalmacen}
                                    IdAlmacen={this.state.IdAlmacen}
                                    idMovAlmacen={this.state.idMovAlmacen}
                                />
                            </Modal>

                    }
                    {
                        this.state.modalIsOpenPDF &&
                        <ModalPDF isOpen={this.state.modalIsOpenPDF} onClose={this.handleCloseModalPDF} width='900px'
                                  title="Visor PDF">
                            <VisorPDF fileName={`${this.state.nroMA_Seleccionado}.pdf`}>
                                <ReporteMA extImg={this.state.extImg} itemma={this.state.itemmovimientoalmacen}
                                           cabma={this.state.cabma}
                                           detma={this.state.detma}/>
                            </VisorPDF>
                        </ModalPDF>
                    }
                </div>

            </div>
        );
    }
}

export default MovimientoAlmacenLista;
