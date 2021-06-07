import React from "react";
import MovimientoAlmacenForm from "./MovimientoAlmacenForm"
import swal from "sweetalert";
import PageLoading from '../PageLoading';

import {calcTotalDetVenta, extractTwoDecimalsForNumber} from "../../helpers/calcularVenta";
import {calcularTotales, COD_TIPO_AFECTACION, decimalAdjust, EXONERADA, INAFECTA} from "../../Global";

class MovimientoAlmacenEditar extends React.Component {

    constructor(props) {
        super(props)
        this.state = {
            loading: true,
            error: null,
            idMovAlmacen: 0,
            dataTipoMovimiento: [],
            dataTipoTransaccion: [],
            dataTipoDocumentoSunat: [],
            dataListaProductos: [],
            dataListaProveedores: [],

            dataDetalleMovimientoAlmacen: [],

            form: {
                accion: null,
                modalProveedorIsOpen: false,
                EsCompraLocal: true,
                IdProveedor: null,
                IdMovimientoAlmacen: null,
                NroMA: '',
                FechaActual: new Date(),
                FechaMovimiento: new Date(),
                IdTipoMovimientoAlmacen: null,
                IdTipoTransaccionAlmacen: null,
                IdTipoDocumentoSunat: null,
                NroDocumentoSunat: '',
                IdOrdenCompra: null,
                NroOrdenCompra: '',
                Estado: 'Sin Procesar',

                IdUnidad: null,
                IdPresentacion: null,
                IdProducto: null,
                IdLote: null,
                IdStock: null,

                id_SelectSearch: null,
                Precio: 0.00,
                Cantidad: 0.00,
                precioCostoIgv: 0.00,

                Total: 0.00,
                SubTotal: 0.00,
                IGV: 0.00,

                vTotal: 0.00,
                vSubTotal: 0.00,
                vIGV: 0.00,

                nroSerie: "",
                totalExoneradas: 0,
                totalInafectas: 0
            }
        }
    }

    componentDidMount() {
        this.inicio()
    }

    inicio = async () => {
        await this.listaTipoMovimiento()
        await this.listaTipoDocumentosSunat()
        await this.listaProductos()
        await this.listaProveedores();
        if (this.props.accion === 'Editar') {
            await this.traerMovimientoAlmacenPorId();
            await this.listaDetalleMovimientoAlmacen()
        }
    }

    listaTipoMovimiento = async () => {
        this.setState({loading: true, error: null});
        try {
            const response = await fetch("/api/movimientosalmacen/tipomovimiento/list");
            const data = await response.json();
            if (data) {
                this.setState({
                    // loading: false,
                    dataTipoMovimiento: data[1],
                    form: {
                        ...this.state.form,
                        IdTipoMovimientoAlmacen: data[1][0].IdTipoMovimientoAlmacen,
                    }
                });
                await this.listaTipoTransaccion(data[1][0].IdTipoMovimientoAlmacen)
            } else {
                console.log("data vacia")
            }
        } catch (error) {
            this.setState({loading: false, error: error});
        }
    }

    listaTipoTransaccion = async (id) => {
        this.setState({loading: true, error: null});
        try {
            const response = await fetch(`/api/movimientosalmacen/tipotransaccion/list/${id}`);
            const data = await response.json();
            if (data) {
                this.setState({
                    dataTipoTransaccion: data[1],
                    form: {
                        ...this.state.form,
                        IdTipoTransaccionAlmacen: data[1][0].IdTipoTransaccionAlmacen,
                        EsCompraLocal: parseInt(data[1][0].IdTipoTransaccionAlmacen) === 2 ? true : false,
                        IdOrdenCompra: parseInt(data[1][0].IdTipoTransaccionAlmacen) === 2 ? this.state.form.IdOrdenCompra : null,
                        NroOrdenCompra: parseInt(data[1][0].IdTipoTransaccionAlmacen) === 2 ? this.state.form.NroOrdenCompra : null,
                    }
                });
            } else {
                console.log("data vacia")
            }
        } catch (error) {
            this.setState({loading: false, error: error});
        }
    }

    listaTipoDocumentosSunat = async () => {
        ////debugger
        this.setState({loading: true, error: null});
        try {
            const response = await fetch(`/api/movimientosalmacen/tipodocumentossunat/list`);
            const data = await response.json();
            if (data) {
                this.setState({
                    // loading: false,
                    dataTipoDocumentoSunat: data,
                    form: {
                        ...this.state.form,
                        IdTipoDocumentoSunat: data[0].IdTipoDocumentoSunat,
                    }
                });
            } else {
                console.log("data vacia")
            }
        } catch (error) {
            this.setState({loading: false, error: error});
        }
    }

    listaDetalleMovimientoAlmacen = async (id = null) => {
        this.setState({loading: true, error: null});
        let idAux = this.state.form.IdMovimientoAlmacen === null ?
            window.sessionStorage.getItem('idMovAlmacen') : this.state.form.IdMovimientoAlmacen;
        let idMov = id === null ? idAux : id;
        try {
            const response = await fetch(`/api/movimientosalmacen/detallemovimiento/list/${idMov}`);
            const data = await response.json();
            if (data) {
                this.setState({
                    loading: false,
                });
                await this.TributosInProductos(data[1])
            } else {
                console.log("data vacia")
            }
        } catch (error) {
            console.log("error ", error);
            this.setState({loading: false, error: error});
        }
    }

    TributosInProductos = async (detalle) => {
        let newDetalle = [...detalle];

        newDetalle.sort((a, b) => {
            if (a.IdDetalleMovimientosAlmacen <= b.IdDetalleMovimientosAlmacen)
                return 1;
            return 0;
        });

        for (let i = 0; i < newDetalle.length; i++)
            newDetalle[i].Tributos = JSON.parse(newDetalle[i].Tributos)

        this.setState({
            loading: false,
            dataDetalleMovimientoAlmacen: newDetalle
        })
        this.calcularTotales(newDetalle)
    }

    listaProductos = async (idTipoDoc = null) => {
        this.setState({loading: true, error: null});
        const tipoDoc =
            idTipoDoc ? this.state.dataTipoDocumentoSunat.find(s => String(s.IdTipoDocumentoSunat) === String(idTipoDoc)) :
                this.state.dataTipoDocumentoSunat.find(s => s.IdTipoDocumentoSunat === this.state.form.IdTipoDocumentoSunat)

        try {
            const response = await fetch(`/api/ordenescompra/listprod/382?tipoDoc=${tipoDoc.Codigo}`, []);
            const data = await response.json();
            this.setState({
                loading: false,
                dataListaProductos: data[0],
            });
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    }

    listaProveedores = async () => {
        this.setState({loading: true, error: null});
        try {
            const response = await fetch(`/api/proveedores/list/`);
            const data = await response.json();
            this.setState({
                loading: false,
                dataListaProveedores: data[1],
            });
        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    }

    traerMovimientoAlmacenPorId = async () => {
        this.setState({loading: true, error: null});
        try {
            let id = this.props.itemmovimientoalmacen.idmovimientoalmacen ?
                this.props.itemmovimientoalmacen.idmovimientoalmacen :
                window.sessionStorage.getItem('idMovAlmacen');
            const response = await fetch(`/api/movimientosalmacen/item/${id}`);
            const obj = await response.json();
            let [serie, nroDoc] = this.extractSerieYDoc(obj[1][0].NroDocumentoSunat)

            this.setState({
                form: {
                    ...this.state.form,
                    IdMovimientoAlmacen: obj[1][0].IdMovimientoAlmacen,
                    NroMA: obj[1][0].Numero,
                    FechaMovimiento: new Date(obj[1][0].FechaMovimiento + "T00:00:00.000-05:00"),
                    IdTipoMovimientoAlmacen: obj[1][0].IdTipoMovimientoAlmacen,
                    IdTipoTransaccionAlmacen: obj[1][0].IdTipoTransaccionAlmacen,
                    IdAlmacen: obj[1][0].IdAlmacen,
                    IdTipoDocumentoSunat: obj[1][0].IdTipoDocumentoSunat,
                    NroDocumentoSunat: nroDoc,
                    IdOrdenCompra: obj[1][0].IdOrdenCompra,
                    NroOrdenCompra: obj[1][0].NroOrdenCompra,
                    Estado: obj[1][0].Estado,
                    IdProveedor: obj[1][0].IdProveedor,
                    Glosa: obj[1][0].Glosa,
                    SubTotal: obj[1][0].SubTotal,
                    IGV: obj[1][0].IGV,
                    Total: obj[1][0].Total,
                    nroSerie: serie
                }
            }, () => this.listaProductos(obj[1][0].IdTipoDocumentoSunat));


        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }
    }

    extractSerieYDoc(nroDoc) {
        let i = nroDoc.lastIndexOf('-');
        if (i !== -1) {
            let numDoc = nroDoc.substr(i + 1, nroDoc.length);
            let serie = nroDoc.substr(0, i);
            return [serie, numDoc];
        }
        return ["", nroDoc];
    }

    handleSubmit = async (e) => {
        ////debugger
        if (this.state.form.IdTipoMovimientoAlmacen &&
            this.state.form.IdTipoMovimientoAlmacen &&
            this.state.form.NroDocumentoSunat != '' &&
            this.state.form.nroSerie !== "" && this.state.form.nroSerie.length
        ) {
            if (this.props.accion == 'Nuevo') {
                await this.crearMovimientoAlmacen();
            } else {
                await this.actualizarMovimientoAlmacen();
            }


        } else {
            const r = this.props.accion == 'Nuevo' ? "Crear" : "Actualizar";
            swal({
                title: 'Atención.!',
                text: `No se puede ${r} el registro de Movimiento de Almacén, información incompleta...`,
                icon: 'error'
            })
        }

    }

    formatDate = (date, formatstring) => {
        ////debugger
        switch (formatstring) {
            case 'dd-mm-yyyy':
                return `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`;
            case 'yyyy-mm-dd':
                return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
            default:
                return `${date.getMonth() + 1}-${date.getDate()}-${date.getFullYear()}`
            // code block
        }
    }

    crearMovimientoAlmacen = async () => {
        try {
            const config = {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    IdMovimientoAlmacen: 1,
                    Numero: '',
                    FechaRegistro: this.formatDate(this.state.form.FechaActual, 'yyyy-mm-dd'),
                    FechaMovimiento: this.formatDate(this.state.form.FechaMovimiento, 'yyyy-mm-dd'),
                    Glosa: this.state.form.Glosa,
                    IdTipoTransaccionAlmacen: this.state.form.IdTipoTransaccionAlmacen,
                    IdAlmacen: this.props.IdAlmacen,
                    IdTipoDocumentoSunat: this.state.form.IdTipoDocumentoSunat,
                    NroDocumentoSunat: `${this.state.form.nroSerie}-${this.state.form.NroDocumentoSunat}`,
                    IdOrdenCompra: this.state.form.IdOrdenCompra,
                    NroOrdenCompra: this.state.form.NroOrdenCompra,
                    Estado: this.state.form.Estado,
                    IdProveedor: this.state.form.IdProveedor
                })
            };
            const response = await fetch(`/api/movimientosalmacen/add/`, config);
            const rpta = await response.json();
            if (parseInt(rpta[0][0][0].estado) !== -1) // creó correctamente
            {
                window.sessionStorage.setItem('idMovAlmacen', rpta[0][0][0].estado);
                this.setState({
                    form: {
                        ...this.state.form,
                        IdMovimientoAlmacen: rpta[0][0][0].estado,
                    },
                    idMovAlmacen: rpta[0][0][0].estado
                })
                await this.listaDetalleMovimientoAlmacen(rpta[0][0][0].estado)
                await this.props.cambiarAccion('Editar');

                swal({
                    title: 'Atención..!',
                    text: `Movimiento de Almacen creado, registre su detalle...`,
                    icon: 'success'
                })

                await this.props.listaMovimientosAlmacenPorAlmacen(this.props.IdAlmacen);

            } else {
                swal({
                    title: 'Atención..!',
                    text: `Error al Crear registro Movimiento Almacén...`,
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

    actualizarMovimientoAlmacen = async () => {
        try {
            const config = {
                method: 'PUT',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    IdMovimientoAlmacen: this.state.form.IdMovimientoAlmacen,
                    FechaMovimiento: this.formatDate(this.state.form.FechaMovimiento, 'yyyy-mm-dd'),
                    Glosa: this.state.form.Glosa,
                    IdTipoTransaccionAlmacen: this.state.form.IdTipoTransaccionAlmacen,
                    IdAlmacen: this.props.IdAlmacen,
                    IdTipoDocumentoSunat: this.state.form.IdTipoDocumentoSunat,
                    NroDocumentoSunat: `${this.state.form.nroSerie}-${this.state.form.NroDocumentoSunat}`,
                    IdOrdenCompra: this.state.form.IdOrdenCompra,
                    NroOrdenCompra: this.state.form.NroOrdenCompra,
                    IdProveedor: this.state.form.IdProveedor
                })
            };
            let idMovAlmacen = this.state.form.IdMovimientoAlmacen;
            const res = await fetch(`/api/movimientosalmacen/update/${idMovAlmacen}`, config);
            const rpta = await res.json();

            if (rpta.respuesta) // actualizó correctamente
            {
                swal({
                    title: 'Atención..!',
                    text: `Se Actualizó correctamente el Movimiento de Almacèn...`,
                    icon: 'success'
                })
                await this.props.listaMovimientosAlmacenPorAlmacen(this.props.IdAlmacen);
            } else {
                swal({
                    title: 'Atención..!',
                    text: `Error al Actualizar el Movimiento de Almacèn...`,
                    icon: 'error'
                })
            }
            this.props.onClose();

        } catch (error) {
            this.setState({
                loading: false,
                error: error,
            });
        }

    }

    handleChangeForm = (e) => {
        this.setState({
            form: {
                ...this.state.form,
                [e.target.name]: e.target.value,
            },
        });
    }

    handleChangeFechaMovimiento = (date) => {
        this.setState({
            form: {
                ...this.state.form,
                FechaMovimiento: date,

            },
        });
    }

    handleChangeTipoMovimiento = async (e) => {
        ////debugger
        // this.setState({loading: true, error: null});
        this.setState({
            form: {
                ...this.state.form,
                IdTipoMovimientoAlmacen: parseInt(e.target.value),
            }
        });
        await this.listaTipoTransaccion(parseInt(e.target.value))
        this.setState({loading: false, error: null});
    }

    handleChangeTipoTransaccion = async (e) => {
        // Si es Compra Local, IdTipoTransaccionAlmacen = 1
        this.setState({
            form: {
                ...this.state.form,
                IdTipoTransaccionAlmacen: parseInt(e.target.value),
                EsCompraLocal: parseInt(e.target.value) === 2 ? true : false,
                IdOrdenCompra: parseInt(e.target.value) === 2 ? this.state.form.IdOrdenCompra : null,
                NroOrdenCompra: parseInt(e.target.value) === 2 ? this.state.form.NroOrdenCompra : null,


            }
        });
    }

    handleChangeTipoDocumentoSunat = async (e) => {
        ////debugger
        this.setState({
            form: {
                ...this.state.form,
                IdTipoDocumentoSunat: parseInt(e.target.value),
            }
        });

        this.listaProductos(parseInt(e.target.value));
    }

    handleChangeProveedor = async (e) => {
        this.setState({
            form: {
                ...this.state.form,
                IdProveedor: parseInt(e.target.value),
            }
        });
    }

    handleClickNuevoProveedor = (e) => {
        // e.preventDefault();
        console.log('ingreso')
        this.setState({
            form: {
                ...this.state.form,
                modalProveedorIsOpen: true,
                accion: 'NuevoProveedor'
            }
        })

    }

    handleClickBuscarProveedor = () => {
        // console.log('ingreso')
        this.setState({
            form: {
                ...this.state.form,
                modalProveedorIsOpen: true,
                accion: 'BuscarProveedor'
            }
        })
    }

    handleCloseModalProv = () => {
        this.setState({
            form: {
                ...this.state.form,
                modalProveedorIsOpen: false,
            }
        })
    }

    AsignarValorDoc = (dataProveedor) => {
        //console.log(dataProveedor)
        // debugger
        this.listaProveedores().then(() => {
            this.setState({
                form: {
                    ...this.state.form,
                    IdProveedor: dataProveedor.IdProveedor
                },
            });
        })
    }

    handleChange_SelectSearch = (selectedOption) => {
        this.setState({
            form: {
                ...this.state.form,
                id_SelectSearch: selectedOption.value,
                IdProducto: selectedOption.IdProducto,
                Precio: selectedOption.PrecioCosto,
                IdUnidad: selectedOption.IdUnidad,
                IdPresentacion: selectedOption.IdPresentacion,
                precioCostoIgv: selectedOption.precioCostoIgv,
            }
        });
    }

    handleChangePrecio = (e) => {
        ////debugger
        this.setState({
            form: {
                ...this.state.form,
                Precio: e
            }
        });
    }

    handleChangePrecioIgv = (e) => {
        this.setState({
            form: {
                ...this.state.form,
                Precio: e / 1.18
            }
        });
    }

    handleChangeCantidad = (e) => {
        ////debugger
        this.setState({
            form: {
                ...this.state.form,
                Cantidad: e
            }
        });
    }

    handleEliminarItem = (reg) => {
        //debugger
        // reg.preventDefault();
        swal({
            title: 'Atención...! ',
            text: `Desea Eliminar el item ${reg.NomProducto}?`,
            icon: 'error',
            buttons: [
                'No',
                'Si'
            ],
        }).then((isConfirm) => {
            //debugger
            if (isConfirm) {
                this.eliminarItem(reg);
            }
        })

    }

    eliminarItem = async (reg) => {
        var id = reg.IdDetalleMovimientosAlmacen
        try {
            if (id) {
                const response = await fetch(`/api/movimientosalmacen/detallemovimiento/delete/${id}`, {
                    method: "DELETE",
                    headers: {
                        Accept: "application/json",
                        "Content-Type": "application/json"
                    }
                });
                const rpta = await response.json();
                if (rpta) {
                    await this.listaDetalleMovimientoAlmacen();
                    swal({
                        title: 'Atención...! ',
                        text: `Item eliminado correctamente...`,
                        icon: 'success'
                    })
                }

            }
        } catch (error) {
            this.setState({
                loading: false,
                error: error
            });
        }

    }

    handleAgregarItem = async () => {
        if (!this.state.form.IdProducto) {
            swal({
                title: 'Atención...! ',
                text: `Elija un Producto...`,
                icon: 'error'
            })

        } else if (parseFloat(this.state.form.Cantidad) <= 0 || parseFloat(this.state.form.Precio) <= 0) {
            swal({
                title: 'Atención...! ',
                text: `Verifique valores de Precio y Cantidad...`,
                icon: 'error'
            })
        } else {
            try {
                const prod = this.state.dataListaProductos.find(i => String(i.IdPresentacion) === String(this.state.form.IdPresentacion));
                const precio = prod.IdGrupoAfectacionIGV === EXONERADA || prod.IdGrupoAfectacionIGV === INAFECTA ? this.state.form.Precio : this.state.form.Precio * 1.18

                const config = {
                    method: 'POST',
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        IdDetalleMovimientosAlmacen: "1",
                        FechaCaducidad: null,
                        IdMovimientoAlmacen: this.state.form.IdMovimientoAlmacen,
                        IdProducto: this.state.form.IdProducto,
                        IdLote: this.state.form.IdLote,
                        IdPresentacion: this.state.form.IdPresentacion,
                        IdUnidad: this.state.form.IdUnidad,
                        IdStock: this.state.form.IdStock,
                        Cantidad: this.state.form.Cantidad,
                        Precio: precio,
                        Total: calcTotalDetVenta(precio, this.state.form.Cantidad)
                    })
                };
                const response = await fetch(`/api/movimientosalmacen/detallemovimiento/add/`, config);
                const rpta = await response.json();
                if (rpta[0][0][0].estado == 'Insertado') {
                    await this.listaDetalleMovimientoAlmacen()
                    swal({
                        title: 'Atención...! ',
                        text: `Item agregado con éxito...`,
                        icon: 'success'
                    })
                } else if (rpta[0][0][0].estado == 'Duplicado') {
                    swal({
                        title: 'Atención...! ',
                        text: `El item elegido ya está en lista...`,
                        icon: 'error'
                    })
                }

            } catch (error) {
                console.error(error.message)
            }
        }
    };

    calcularTotales(items) {
        let lista = items.map(item => {
            const {
                Cantidad,
                Precio,
                Tributos
            } = item
            return ({
                PrecioVenta: decimalAdjust('floor', Precio, -2),
                Tributos,
                TasaISC: 0,
                Cantidad: decimalAdjust('floor', Cantidad, -2),
                Gratuito: 0,
                Descuento: 0,
                IdAfectacionIgv: 1,
                codAfectIgv: item.codAfectIgv,
            })
        });

        const tmpItems = [...lista];

        const totalesMA = calcularTotales(items);

        const tmpTotal = tmpItems.map(l => l.PrecioVenta * l.Cantidad)
            .reduce((a, b) => a + b, 0);

        let totalExoneradas = tmpItems.filter(l => l.codAfectIgv === COD_TIPO_AFECTACION.EXONERADO_ONEROSA
            || l.codAfectIgv === COD_TIPO_AFECTACION.EXONERADO_GRATUITO).map(l => l.PrecioVenta * l.Cantidad)
            .reduce((a, b) => a + b, 0);

        let totalInafectas = tmpItems.filter(l => l.codAfectIgv === COD_TIPO_AFECTACION.INAFECTO_ONEROSA
            || l.codAfectIgv === COD_TIPO_AFECTACION.INAFECTO_BONIFICACION).map(l => l.PrecioVenta * l.Cantidad)
            .reduce((a, b) => a + b, 0);

        this.setState({
            form: {
                ...this.state.form,
                totalExoneradas: totalExoneradas,
                totalInafectas: totalInafectas,
                vSubTotal: totalesMA.gravados,
                vIGV: decimalAdjust('floor', totalesMA.gravados * 0.18, -2),
                vTotal: tmpTotal,

                SubTotal:
                    (totalesMA.gravados + totalesMA.inafectos + totalesMA.exonerados)
                        .toLocaleString("en", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2
                        }),

                IGV: extractTwoDecimalsForNumber(totalesMA.gravados * 0.18).toLocaleString("en", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    }
                ),
                Total: totalesMA.total.toLocaleString("en", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2
                    }
                ),

            }
        })
    }


    render() {
        if (this.state.error) {
            return `Error: ${this.state.error.message}`;
        }
        if (
            (this.state.loading === true && this.state.dataTipoMovimiento.length === 0) ||
            (this.state.loading === true && this.state.dataListaProductos.length === 0) ||
            (this.state.loading === true && this.state.dataTipoDocumentoSunat.length === 0) ||
            (this.state.loading === true && this.state.dataTipoTransaccion.length === 0) ||
            (this.state.loading === true && this.state.dataDetalleMovimientoAlmacen.length === 0)
        ) {
            return <div>
                <hr width="1024px"/>
                <PageLoading/>
            </div>
        }

        return (
            <div>
                <MovimientoAlmacenForm
                    accion={this.props.accion}

                    handleCloseModalMA={this.props.onClose}

                    dataTipoMovimiento={this.state.dataTipoMovimiento}
                    dataTipoTransaccion={this.state.dataTipoTransaccion}
                    dataTipoDocumentoSunat={this.state.dataTipoDocumentoSunat}
                    dataDetalleMovimientoAlmacen={this.state.dataDetalleMovimientoAlmacen}
                    dataListaProductos={this.state.dataListaProductos}
                    dataListaProveedores={this.state.dataListaProveedores}

                    form={this.state.form}

                    handleChangeFechaMovimiento={this.handleChangeFechaMovimiento}

                    handleClickNuevoProveedor={this.handleClickNuevoProveedor}
                    handleClickBuscarProveedor={this.handleClickBuscarProveedor}
                    handleCloseModalProv={this.handleCloseModalProv}

                    AsignarValorDoc={this.AsignarValorDoc}

                    handleChangeTipoMovimiento={this.handleChangeTipoMovimiento}
                    handleChangeTipoTransaccion={this.handleChangeTipoTransaccion}
                    handleChangeTipoDocumentoSunat={this.handleChangeTipoDocumentoSunat}
                    handleChangePrecio={this.handleChangePrecio}
                    handleChangePrecioIgv={this.handleChangePrecioIgv}
                    handleChangeCantidad={this.handleChangeCantidad}
                    handleAgregarItem={this.handleAgregarItem}
                    handleSubmit={this.handleSubmit}
                    handleChangeForm={this.handleChangeForm}
                    handleChange_SelectSearch={this.handleChange_SelectSearch}
                    handleEliminarItem={this.handleEliminarItem}
                    handleChangeProveedor={this.handleChangeProveedor}

                />
            </div>
        )

    }
}

export default MovimientoAlmacenEditar
