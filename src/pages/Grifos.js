import React, { useState, useEffect } from 'react';
import IslandSelector from '../componentes/PuntoVenta/IslandSelector';
import ClientPicker from '../componentes/invoice/ClientPicker';
import InvoiceInfoInput from '../componentes/invoice/InvoiceInfoInput';
import DetallesProductoPreventa from '../componentes/Preventas/DetallesProductoPreventa';
import { BOLETA, calcularTotales, FACTURA, IGV, EFECTIVO, YAPE, VISA, MASTER, AMERICAN, OTROS, PAGO_CREDITO, PLIN, RAPPI, TUNKI, IVAP, CREDITO, CONTADO, decimalAdjust } from '../Global';
import DocTypeSelector from '../componentes/invoice/DocTypeSelector';
import { defaultPostHeaders, pfetch } from '../helpers/wrappers';
import { notificarError } from '../componentes/Almacenes/AlmacenNotify';
import _ from 'lodash';
import $ from 'jquery';
import { getPayloadFromPreVenta } from '../helpers/utils';
import {
    FindPrecioEspecial,
    FindPrecioFamiliar,
    FindPrecioMenor,
    FindPrecioPorMayor,
    GetPrecioCosto,
    getPrecioPorMayor
} from '../componentes/Preventas/PreciosPreventa';
import { calcTotal } from '../Global';
import EfectivoImg from './RegistroVentas/images/efectivo.png';
import Mastercard from './RegistroVentas/images/mastercard.png';
import Visa from './RegistroVentas/images/visa.png';
import American from './RegistroVentas/images/american.png';
import OtrosPagos from './RegistroVentas/images/otros.png';
import Credito from './RegistroVentas/images/credito.png';
import Yape from './RegistroVentas/images/yape.png';
import Plin from './RegistroVentas/images/plin logo.png';
import Rappi from './RegistroVentas/images/rappi logo.png';
import Tunki from './RegistroVentas/images/tunki logo.png';
import calcularVenta from '../helpers/calcularVenta';
import GrifosPagos from './GrifosPagos';

const Grifos = () => {
    const [isMobile, setIsMobile] = useState(false);
    const [payload, setPayload] = useState({ detalles: [] });
    const [totales, setTotales] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [addedFirstItem, setAddedFirstItem] = useState(false);
    const [pagos, setPagos] = useState([]);
    const [totalPagado, setTotalPagado] = useState(0);
    const [vuelto, setVuelto] = useState(0);
    const [showModalValidacion, setShowModalValidacion] = useState(false);
    const [modalValidacionTipoPago, setModalValidacionTipoPago] = useState(null);
    const [disableCredit, setDisableCredit] = useState(false);
    const [disableAll, setDisableAll] = useState(false);
    const [shouldRemovePayments, setShouldRemovePayments] = useState(false);
    const [confEmpresa, setConfEmpresa] = useState(false);
    const queryParams = new URLSearchParams(window.location.search);

    useEffect(() => {
        if (addedFirstItem) {
            onAddPreInvoice();
        }
    }, [addedFirstItem]);

    useEffect(() => {
        const clienteVarios = payload._client?.NroTipoDocumento === "99999999";
        const hasCreditPayment = pagos.some(p => p.IdTipoPago === PAGO_CREDITO);

        setDisableCredit(clienteVarios || hasCreditPayment);

        if (pagos.length === 0) {
            setDisableAll(false);
            return;
        }

        const lastPaymentIsContado = pagos[pagos.length - 1].IdTipoPago === EFECTIVO;
        setDisableAll(lastPaymentIsContado);
    }, [pagos.length]);

    useEffect(() => {
        const lastPaymentIsContado = pagos.length > 0 && pagos[pagos.length - 1].IdTipoPago === EFECTIVO;
        if (lastPaymentIsContado) {
            setDisableAll(true);
            return;
        }

        const isCompleted = totales.totalMonto - totalPagado <= 0;
        setDisableAll(isCompleted);
    }, [totalPagado]);

    useEffect(() => {
        if (!Array.isArray(pagos) || pagos.length === 0) {
            setShouldRemovePayments(false);
            return;
        }

        let fromLeft = false;
        let fromRight = false;

        let restante = totales.totalMonto;

        for (let i = 0; i < pagos.length; i++) {
            const pago = pagos[i];
            restante = restante - pago.Monto;

            if (restante < 0 && pagos.length - 1 !== i) {
                fromLeft = true;
                break;
            }
        }

        restante = totales.totalMonto;

        for (let i = pagos.length - 1; i >= 0; i--) {
            const pago = pagos[i];
            restante = restante - pago.Monto;

            if (restante < 0 && i > 0) {
                fromRight = true;
                break;
            }
        }

        setShouldRemovePayments(fromLeft || fromRight);
    }, [totalPagado]);

    const checkPerm = async (perm, tipoPago) => {
        try {
            const req = await fetch(`/api/usuarios/${perm}/validar`);

            if (!req.ok) {
                throw new Error();
            }

            const data = await req.json();
            setModalValidacionTipoPago(tipoPago);
            setShowModalValidacion(data.codigoConfirmacion);
        } catch (e) {
            handleTipoPago(tipoPago)();
            setShowModalValidacion(false);
        }
    };

    const handleTipoPago = (IdTipoPago) => {
        if (IdTipoPago === PAGO_CREDITO) {
            return () => checkPerm('vender-a-credito', PAGO_CREDITO);
        }
        return () => addDetallePago(IdTipoPago);
    };

    const addDetallePago = (IdTipoPago) => {
        const remaining = totales.totalMonto - totalPagado;

        const newPago = {
            IdTipoPago,
            Monto: decimalAdjust('floor', remaining, -2),
            Referencia: '',
            FechaPago: new Date().toISOString().split('T')[0]
        };

        const newPagos = [...pagos, newPago];

        setPagos(newPagos);

        const newTotalPagado = newPagos.reduce((total, pago) => total + pago.Monto, 0);
        setTotalPagado(newTotalPagado);
        setVuelto(newTotalPagado - totales.totalMonto);
    };

    const updateMontoPago = async (index, monto) => {
        const newPagos = [...pagos];
        newPagos[index].Monto = parseFloat(monto) || 0;
        setPagos(newPagos);

        const totalPagado = newPagos.reduce((total, pago) => total + pago.Monto, 0);
        setTotalPagado(totalPagado);
        setVuelto(totalPagado - totales.totalMonto);
    };

    const updateReferenciaPago = (index, referencia) => {
        const newPagos = [...pagos];
        newPagos[index].Referencia = referencia;
        setPagos(newPagos);
    };

    const removePago = (index) => {
        const newPagos = [...pagos];
        newPagos.splice(index, 1);
        setPagos(newPagos);

        const totalPagado = newPagos.reduce((total, pago) => total + pago.Monto, 0);
        setTotalPagado(totalPagado);
        setVuelto(totalPagado - totales.totalMonto);
    };

    const handlePagar = async () => {
        if (shouldRemovePayments) {
            alert("El orden de los medios de pago seleccionados no son válidos. Verifique si todos son necesarios e inténtelo otra vez.");
            return;
        }

        if (totalPagado < decimalAdjust('floor', totales.totalMonto, -2)) {
            notificarError("El monto pagado es menor al total");
            return;
        }

        setIsLoading(true);
        try {
            const ventaCalculada = await calcularVenta({
                Descuento: 0,
                TasaIGV: IGV,
                TasaICBPER: 0.3,
                TasaIVAP: IVAP,
                Items: payload.detalles.map(detalle => ({
                    ValorUnitario: detalle.ValorUnitario,
                    Cantidad: detalle.Cantidad,
                    Descuento: detalle.Descuento,
                    Tributos: JSON.parse(detalle.Tributos),
                    TasaISC: detalle.TasaIsc,
                    IdStock: detalle.IdStock,
                    PrecioReferencial: detalle.PrecioReferencial,
                    IdAfectacionIgv: detalle.IdAfectacionIgv,
                    IdPresentacion: detalle.IdPresentacion,
                    TipoCambio: detalle.TipoCambio,
                    Gratuito: detalle.Gratuito,
                    PrecioVenta: detalle.PrecioVenta,
                }))
            });

            await registrarVenta(ventaCalculada);
            alert("Venta registrada correctamente");
        } catch (e) {
            console.error(e);
            notificarError("No se pudo registrar la venta");
        } finally {
            setIsLoading(false);
        }
    };

    const registrarVenta = async (ventaCalculada) => {
        const totales = calcularTotales(payload.detalles);
        const pagosInfo = pagos?.map(p => p.extra_metadata).filter(e => !!e);

        const response = await fetch("/api/ventas/new", {
            method: "POST",
            headers: defaultPostHeaders(),
            body: JSON.stringify({
                IdCliente: payload._client?.IdCliente,
                IdTipoOperacion: payload.IdPreventa,
                TipoTabla: "Preventas",
                Estado: "GENERADO",
                IdModalidadPago: pagos.some(({IdTipoPago}) => IdTipoPago === PAGO_CREDITO) ? CREDITO : CONTADO,
                IdTipoComprobante: payload.IdTipoDocumentoSunat,
                IdMoneda: 1,
                TipoCambio: 1,
                TasaIGV: IGV,
                TasaICBPER: 0.3,
                DescuentoTotal: 0,
                Gravadas: totales.gravados,
                Exoneradas: totales.exonerados,
                Inafectas: totales.inafectos,
                ICBPER: totales.icbper,
                Exportacion: 0.0,
                Total: totales.total,
                Vuelto: vuelto,
                Observacion: payload.Observaciones || "",
                IGV: totales.gravados * IGV,
                ISC: ventaCalculada.ISC,
                Gratuitas: totales.gratuitos,
                PorcentajeDescuento: ventaCalculada.PorcentajeDescuento,
                IVAP: ventaCalculada.IVAP,
                TasaIVAP: ventaCalculada.TasaIVAP,
                TasaISC: ventaCalculada.ISC,
                descuento: ventaCalculada.Descuento,
                Redondeo: totales.redondeo,
                pagosInfo: JSON.stringify(pagosInfo),
                guiaRemision: payload.GuiaRemision,
                ordenCompra: payload.OrdenCompra
            })
        });

        if (!response.ok) {
            throw new Error();
        }

        const [[table_data], [header]] = await response.json();
        let error = false;
        if (header._estado) {
            error = header._estado;
        } else if (header._estadoRegistroVentas !== true) {
            error = header._estadoRegistroVentas;
        }

        if (error) {
            throw new Error(error);
        }

        const [{IdRegistroVenta}] = table_data;

        // Registrar pagos
        await fetch("/api/pagos/new", {
            method: "POST",
            headers: defaultPostHeaders(),
            body: JSON.stringify({
                DetallesPagos: pagos.map(pago => [
                    IdRegistroVenta,
                    pago.IdTipoPago,
                    pago.Monto,
                    "PAGADO",
                    pago.Referencia,
                    pago.FechaPago,
                    true,
                    0
                ])
            })
        });

        // Registrar detalles de venta
        await fetch("/api/ventas/detalles/new", {
            method: "POST",
            headers: defaultPostHeaders(),
            body: JSON.stringify({
                Items: ventaCalculada.Items.map(detalle => [
                    IdRegistroVenta,
                    detalle.IdStock,
                    detalle.Cantidad,
                    detalle.PrecioReferencial,
                    detalle.PrecioVenta,
                    detalle.IdAfectacionIgv,
                    detalle.IdPresentacion,
                    detalle.Total,
                    detalle.Descuento,
                    detalle.TipoCambio,
                    detalle.ISC,
                    detalle.IGV,
                    detalle.ICBPER,
                    detalle.IVAP,
                    detalle.TasaISC,
                    detalle.ValorUnitario,
                    detalle.DescuentoSI,
                    detalle.Gratuito
                ])
            })
        });

        // Enviar a SUNAT
        await fetch(`/api/configFactElectronica/ce/${IdRegistroVenta}`);
    };

    const showDecrementPriceError = _.debounce(() => {
        const items = [...payload.detalles];

        for (let i = 0; i < items.length; i++) {
            const item = items[i];

            if ('priceIsOk' in item && !item.priceIsOk) {
                notificarError(`Hay un error! El precio no puede ser inferior al precio de venta original. Posición ${i + 1}`)
                break;
            }
        }
    }, 500);

    const updateState = (items, additional = {}) => {
        const totales = calcularTotales(items);
        
        setPayload(prev => ({
            ...prev,
            detalles: items,
            _totales: { ...totales }
        }));
        setTotales({
            Gravado: totales.gravados,
            Inafecto: totales.inafectos,
            Exonerado: totales.exonerados,
            IGVPreventa: totales.gravados * IGV,
            Gratuitas: totales.gratuitos,
            totalMonto: totales.total,
            ICBPERPreventa: totales.icbper,
            redondeo: totales.redondeo,
        });

        if (items.length === 1 && !addedFirstItem) {
            setAddedFirstItem(true);
        }
    };

    const onAddPreInvoice = async () => {
        let tmpPayload = getPayloadFromPreVenta(payload);

        $(".trDetallePreventa").removeClass("alert alert-danger");

        try {
            setIsLoading(true);
            const response = await fetch("/api/pre-invoice/add/v2", {
                method: "POST",
                headers: { ...defaultPostHeaders() },
                body: JSON.stringify(tmpPayload)
            });

            if (!response.ok) {
                throw new Error();
            }

            const data = await response.json();

            const {IdPreventa} = data;
            getPreventa(IdPreventa);
            
            alert("Venta agregada correctamente");
        } catch (e) {
            console.error(e);
            if (e.message.includes("stock")) {
                $("#BtnReloadProds").click();
            }
            notificarError(e.message || "No se pudo agregar la venta");
        } finally {
            setIsLoading(false);
        }
    };

    const onSelectItem = (item, descuento = 0, cantidad = 1) => {
        $("#InputBuscarProd").focus();
        let items = [...payload.detalles];
        const i = items.indexOfObject(item, 'IdPresentacion');

        if (i !== -1) {
            items[i].Cantidad = items[i].Cantidad + cantidad;
            FindPrecioPorMayor([], items[i]);
            items[i].Total = calcTotal(items[i]);
        } else {
            FindPrecioPorMayor([], item);

            const detail = {
                ...item,
                Cantidad: cantidad,
                Descuento: 0,
                PrecioVenta: item.PrecioVenta,
                PrecioEspecial: FindPrecioEspecial([], item),
                PrecioFamiliar: FindPrecioFamiliar([], item),
                PrecioCosto: GetPrecioCosto([], item),
                PrecioMenor: FindPrecioMenor([], item),
                precioMayor: getPrecioPorMayor([], item),
                checked: 0,
                oldPrecios: [item.PrecioVenta],
                initialAfectGrat: item.IdAfectacionIgv,
                oldCants: [1],
                NombreProducto: item.descripcion,
                Tributos: item.Tributos
            };

            detail.Total = calcTotal(detail);
            items.push(detail);
        }

        updateState(items);
    };

    const onChangeCantidad = (e, item) => {
        const items = [...payload.detalles];
        const i = items.indexOfObject(item, 'IdPresentacion');
        const val = e.target.value;
        items[i].Cantidad = items[i].IdUnidad === 58 || items[i].IdUnidad === 59 ? parseInt(val) : val;
        FindPrecioPorMayor([], items[i]);
        items[i].Total = calcTotal(items[i]);
        updateState(items);
    };

    const onPriceChange = (e, item) => {
        const btnGenerar = document.querySelector('button.generar__boton.btn.btn-success.boton-generar-resp.letra-total');

        if (!payload.conf?.canUpdatePrice && payload.conf?.canIncrementProductPrice) {
            const items = [...payload.detalles];
            const i = items.indexOfObject(item, 'IdPresentacion');
            const nuevoPrecio = e.target.value;

            items[i].priceIsOk = +nuevoPrecio >= +items[i].precio;

            if (!items[i].priceIsOk) {
                showDecrementPriceError();
            }
        }

        const items = [...payload.detalles];

        btnGenerar.removeAttribute("disabled");

        for (let item of items) {
            if ('priceIsOk' in item && !item.priceIsOk) {
                btnGenerar.setAttribute("disabled", "true");
                break;
            }
        }

        const val = e.target.value;
        const i = items.indexOfObject(item, 'IdPresentacion');
        items[i].oldPrecios.push(items[i].PrecioVenta);
        items[i].PrecioVenta = val;
        items[i].Total = calcTotal(items[i]);
        updateState(items);
    };

    const onAddQuantity = (item) => {
        const items = [...payload.detalles];
        const i = items.indexOfObject(item, 'IdPresentacion');
        items[i].Cantidad++;
        items[i].oldCants.push(items[i].Cantidad);
        FindPrecioPorMayor([], items[i]);
        items[i].Total = calcTotal(items[i]);
        updateState(items);
    };

    const onSubstractQuantity = (item) => {
        const items = [...payload.detalles];
        const i = items.indexOfObject(item, 'IdPresentacion');
        items[i].Cantidad--;

        if (items[i].Cantidad <= 0) {
            items[i].Total = 0;
        } else {
            items[i].oldCants.push(items[i].Cantidad);
            FindPrecioPorMayor([], items[i]);
            items[i].Total = calcTotal(items[i]);
        }

        updateState(items);
    };

    const onDeleteItem = (item) => {
        let items = [...payload.detalles];
        items.splice(items.indexOfObject(item, 'IdPresentacion'), 1);
        updateState(items);
    };

    const onChangeTotal = (e, item) => {
        const items = [...payload.detalles];
        const i = items.indexOfObject(item, 'IdPresentacion');
        const val = e.target.value;

        items[i].Cantidad = val / items[i].PrecioVenta;
        items[i].Total = val;
        updateState(items);
    };

    const getPreventa = async (IdPreventa) => {
        try {
            setIsLoading(true);
            const response = await fetch(`/api/gestionPreventas/preventa/${IdPreventa}`);
            if (!response.ok) {
                throw new Error();
            }

            const preventa = await response.json();

            const [{IdCliente, IdTipoDocumentoSunat, Observaciones, GuiaRemision, OrdenCompra, Alias}] = preventa.respuesta;

            setPayload(prev => ({
                ...prev,
                IdPreventa,
                IdCliente,
                IdTipoDocumentoSunat,
                Observaciones,
                GuiaRemision,
                OrdenCompra,
                Alias
            }));

            await getDetallePreventa(IdPreventa)
        } catch (e) {
            console.error(e);
            notificarError("No se pudo cargar la preventa");
        } finally {
            setIsLoading(false);
        }
    };

    const getDetallePreventa = async (IdPreventa) => {
        try {
            const response = await fetch(`/api/gestionPreventas/detallepreventa/${IdPreventa}`);
            if (!response.ok) {
                throw new Error();
            }

            const { respuesta: detalles } = await response.json();

            const items = detalles.map(item => {
                const detail = {
                    ...item,
                    Cantidad: item.Cantidad,
                    Descuento: item.Descuento,
                    PrecioVenta: item.PrecioVenta,
                    PrecioEspecial: FindPrecioEspecial([], item),
                    PrecioFamiliar: FindPrecioFamiliar([], item),
                    PrecioCosto: GetPrecioCosto([], item),
                    PrecioMenor: FindPrecioMenor([], item),
                    precioMayor: getPrecioPorMayor([], item),
                    checked: 0,
                    oldPrecios: [item.PrecioVenta],
                    initialAfectGrat: item.IdAfectacionIgv,
                    oldCants: [1],
                    NombreProducto: item.descripcion,
                    Tributos: item.Tributos
                };

                detail.Total = calcTotal(detail);
                return detail;
            });

            updateState(items);
        } catch (e) {
            console.error(e);
            notificarError("No se pudo cargar el detalle de la preventa");
        }
    };

    if (isMobile) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
                <div className="alert alert-warning" role="alert">
                    <h4 className="alert-heading">Dispositivo no compatible</h4>
                    <p>Este modulo solo puede ser utilizado desde una computadora de escritorio.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="container-fluid">
            <div className="row mt-2">
                <div className="col-md-7 px-1">
                    <div className="card rounded-3 border-1 border-dark bg-transparent mb-2">
                        <div className="card-body pb-2">
                            <IslandSelector onSelectItem={onSelectItem} />
                            <div className="preventa__cliente mt-1 mb-1" style={{ display: "block" }}>
                                <div className="row contenedor-muestra-clientes">
                                    <div className="col-12 col-md-8 mb-1" style={{ zIndex: "99" }}>
                                        <ClientPicker 
                                            defaultClient={payload.NroTipoDocumento} 
                                            onSelectClient={c => {
                                                setPayload(prev => ({
                                                    ...prev,
                                                    IdTipoDocumentoSunat: c.NroTipoDocumento.length === 11 ? FACTURA : prev.IdTipoDocumentoSunat,
                                                    _client: c
                                                }));
                                            }}
                                        />
                                    </div>
                                    <div className="preventa__cliente2 botones-desk muestra-clientes">
                                        {payload._client ? `${payload._client.RazonSocial}` : "CLIENTE NO REGISTRADO"}
                                    </div>
                                    <div className="preventa__cliente2 botones-resp">
                                        {payload._client ? `${payload._client.RazonSocial}` : "CLIENTE NO REGISTRADO"}
                                    </div>
                                    <div className="col-12 col-md-3" style={{ zIndex: "99" }}>
                                        <InvoiceInfoInput 
                                            defaultText={queryParams.get("alias") ? queryParams.get("alias") : payload.Alias} 
                                            onChangeInfo={e => {
                                                setPayload(prev => ({
                                                    ...prev,
                                                    alias: e
                                                }));
                                            }} 
                                            placeholder={payload.conf?.useAliasAsOther ? "Placa (opcional)" : "Alias - Placa"}
                                        />
                                    </div>
                                </div>
                            </div>
                            <DocTypeSelector
                                hideDocKeys={payload.conf?.disableSellBtn ? [BOLETA, FACTURA] : null}
                                value={payload.IdTipoDocumentoSunat ? payload.IdTipoDocumentoSunat : BOLETA}
                                onChange={d => {
                                    setPayload(prev => ({
                                        ...prev,
                                        _docType: d,
                                        IdTipoDocumentoSunat: d ? d.key : d,
                                    }));
                                }}
                            />
                            <DetallesProductoPreventa
                                defaultBgInProductDetail={payload.conf?.defaultBgInProductDetail}
                                load={isLoading}
                                detalles={payload.detalles}
                                onSecretKeyPress={(e, item) => {
                                    if (e.ctrlKey && e.shiftKey && e.which === 51) {
                                        const items = [...payload.detalles];
                                        const i = items.indexOfObject(item, 'IdPresentacion');
                                        let foundedItem = items[i];
                                        const precio = foundedItem.precios.find(p => p.NombrePrecio.includes("Mayor"));
                                        foundedItem.Precio = precio ? precio.Precio : 0;
                                        foundedItem.PrecioVenta = precio ? precio.Precio : 0;
                                        foundedItem.ValorUnitario = precio ? precio.ValorUnitario : 0;
                                        foundedItem.Total = calcTotal({Cantidad: items[i].Cantidad, PrecioVenta: foundedItem.PrecioVenta});
                                        foundedItem.PrecioReferencial = parseFloat(foundedItem.PrecioVenta);
                                        updateState(items);
                                    }
                                }}
                                venderConListaPrecios={Number(payload.conf?.canSeePrices)}
                                incrementarPrecioProd={Boolean(payload.conf?.canIncrementProductPrice)}
                                PrecioChange={(e, item) => {
                                    const items = [...payload.detalles];
                                    const i = items.indexOfObject(item, 'IdPresentacion');
                                    let foundedItem = items[i];
                                    const precio = foundedItem.precios.find(p => p.NombrePrecio.includes(e.nativeEvent.target[e.nativeEvent.target.selectedIndex].text));
                                    foundedItem.Precio = precio ? precio.Precio : 0;
                                    foundedItem.PrecioVenta = precio ? precio.Precio : 0;
                                    foundedItem.ValorUnitario = precio ? precio.ValorUnitario : 0;
                                    foundedItem.Total = calcTotal({Cantidad: items[i].Cantidad, PrecioVenta: foundedItem.PrecioVenta});
                                    foundedItem.PrecioReferencial = parseFloat(foundedItem.PrecioVenta);
                                    updateState(items);
                                }}
                                InputCantidadDetalleChange={onChangeCantidad}
                                InputPrecioVentaChange={onPriceChange}
                                RestarCantidadDet={onSubstractQuantity}
                                AgregarCantidadDet={onAddQuantity}
                                RemoveProductoInList={onDeleteItem}
                                handleOpenModalDescuento={() => {}}
                                onBlurInputCantidad={() => {}}
                                descuentoPorCliente={0}
                                onBlurPrecioVenta={() => {}}
                                canUpdatePrice={payload.conf?.canUpdatePrice}
                                canUpdateTotal={payload.conf?.canUpdateTotal}
                                onChangeTotal={onChangeTotal}
                                onBlurTotal={() => {}}
                                hideQuantityButtons={true}
                                hideDeleteButton={true}
                                hideDiscountButton={true}
                                inline={true}
                            />
                        </div>
                    </div>
                </div>
                <div className="col-md-5 px-1">
                    <div className="card rounded-3 border-1 border-dark bg-transparent mb-2">
                        <div className="card-body pb-2">
                            <div className="pagos__container">
                                <div className="row pagos">
                                    <div className="col-12">
                                        <div className="mt-1">PAGOS</div>
                                        <div className="detalles__pago">
                                            <div className="detalles__pago__item">
                                                {pagos.map((pago, index) => (
                                                    <div key={`pay_${index}`} className="detalle__pago">
                                                        <div className="items__detalle__pago botones-desk">
                                                            {pago.IdTipoPago === EFECTIVO && (
                                                                <input
                                                                    type="image"
                                                                    src={EfectivoImg}
                                                                    className="btn btn-outline-success item__detalle__pago--img"
                                                                    alt="Tipo pago Efectivo"
                                                                />
                                                            )}
                                                            {pago.IdTipoPago === MASTER && (
                                                                <input
                                                                    type="image"
                                                                    src={Mastercard}
                                                                    className="btn btn-outline-danger item__detalle__pago--img"
                                                                    alt="Tipo pago Master Card"
                                                                />
                                                            )}
                                                            {pago.IdTipoPago === VISA && (
                                                                <input
                                                                    type="image"
                                                                    src={Visa}
                                                                    className="btn btn-outline-primary item__detalle__pago--img"
                                                                    alt="Tipo pago Visa"
                                                                />
                                                            )}
                                                            {pago.IdTipoPago === AMERICAN && (
                                                                <input
                                                                    type="image"
                                                                    src={American}
                                                                    className="btn btn-outline-info item__detalle__pago--img"
                                                                    alt="Tipo pago American"
                                                                />
                                                            )}
                                                            {pago.IdTipoPago === OTROS && (
                                                                <input
                                                                    type="image"
                                                                    src={OtrosPagos}
                                                                    className="btn btn-outline-warning item__detalle__pago--img"
                                                                    alt="Tipo pago Otros"
                                                                />
                                                            )}
                                                            {pago.IdTipoPago === PAGO_CREDITO && (
                                                                <input
                                                                    type="image"
                                                                    src={Credito}
                                                                    className="btn btn-outline-danger item__detalle__pago--img"
                                                                    alt="Tipo pago Crédito"
                                                                />
                                                            )}
                                                            {pago.IdTipoPago === PLIN && (
                                                                <input
                                                                    type="image"
                                                                    src={Plin}
                                                                    className="btn btn-outline-info item__detalle__pago--img"
                                                                    alt="Tipo pago Plin"
                                                                />
                                                            )}
                                                            {pago.IdTipoPago === RAPPI && (
                                                                <input
                                                                    type="image"
                                                                    src={Rappi}
                                                                    className="btn btn-outline-warning item__detalle__pago--img"
                                                                    alt="Tipo pago Rappi"
                                                                />
                                                            )}
                                                            {pago.IdTipoPago === TUNKI && (
                                                                <input
                                                                    type="image"
                                                                    src={Tunki}
                                                                    className="btn btn-outline-danger item__detalle__pago--img"
                                                                    alt="Tipo pago Tunki"
                                                                />
                                                            )}
                                                            {pago.IdTipoPago === YAPE && (
                                                                <input
                                                                    type="image"
                                                                    src={Yape}
                                                                    className="btn btn-outline-danger item__detalle__pago--img"
                                                                    alt="Tipo pago Yape"
                                                                />
                                                            )}
                                                            <input
                                                                className="item__detalle__pago"
                                                                type="number"
                                                                autoFocus
                                                                placeholder="Monto"
                                                                value={pago.Monto}
                                                                onChange={(e) => updateMontoPago(index, e.target.value)}
                                                                style={{width: "25%"}}
                                                            />
                                                            {pago.IdTipoPago !== PAGO_CREDITO ? (
                                                                <input
                                                                    type="text"
                                                                    className="item__detalle__pago"
                                                                    placeholder="Ref."
                                                                    value={pago.Referencia}
                                                                    onChange={(e) => updateReferenciaPago(index, e.target.value)}
                                                                    style={{width: "25%"}}
                                                                />
                                                            ) : (
                                                                <input
                                                                    type="date"
                                                                    className="item__detalle__pago"
                                                                    value={pago.FechaPago}
                                                                    onChange={(e) => updateReferenciaPago(index, e.target.value)}
                                                                    style={{width: "25%"}}
                                                                />
                                                            )}
                                                            <button 
                                                                className="btn btn-outline-danger"
                                                                onClick={() => removePago(index)}
                                                                style={{marginLeft: "10px"}}
                                                            >
                                                                ×
                                                            </button>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="pagos__methods--container w-100">
                                            <div id="carousel-menu-method-pagos"
                                                 className="carousel carousel-dark slide w-100 botones-desk" data-interval="false">
                                                <div className="carousel-inner">
                                                    <div className="carousel-item active">
                                                        <div className="pagos__methods--container">
                                                            <div className="pagos__methods">
                                                                <input
                                                                    type="image"
                                                                    src={EfectivoImg}
                                                                    className="btn btn-outline-success"
                                                                    onClick={handleTipoPago(EFECTIVO)}
                                                                    data-toggle="tooltip"
                                                                    data-placement="bottom"
                                                                    title="Efectivo"
                                                                    tabIndex="1"
                                                                    disabled={disableAll}
                                                                    autoFocus
                                                                />
                                                            </div>
                                                            <div className="pagos__methods ml-2">
                                                                <input
                                                                    type="image"
                                                                    src={Yape}
                                                                    className="btn btn-yape"
                                                                    onClick={handleTipoPago(YAPE)}
                                                                    data-toggle="tooltip"
                                                                    data-placement="bottom"
                                                                    title="Yape"
                                                                    disabled={disableAll}
                                                                    tabIndex="1"
                                                                />
                                                            </div>
                                                            <div className="pagos__methods ml-2">
                                                                <input
                                                                    type="image"
                                                                    src={Visa}
                                                                    className="btn btn-outline-primary"
                                                                    onClick={handleTipoPago(VISA)}
                                                                    data-toggle="tooltip"
                                                                    data-placement="bottom"
                                                                    disabled={disableAll}
                                                                    title="Visa"
                                                                    tabIndex="1"
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="carousel-item">
                                                        <div className="pagos__methods--container">
                                                            <div className="pagos__methods">
                                                                <input
                                                                    type="image"
                                                                    src={Mastercard}
                                                                    className="btn btn-outline-danger"
                                                                    onClick={handleTipoPago(MASTER)}
                                                                    data-toggle="tooltip"
                                                                    data-placement="bottom"
                                                                    title="Mastercard"
                                                                    disabled={disableAll}
                                                                    tabIndex="1"
                                                                />
                                                            </div>
                                                            <div className="pagos__methods ml-2">
                                                                <input
                                                                    type="image"
                                                                    src={American}
                                                                    className="btn btn-outline-info"
                                                                    onClick={handleTipoPago(AMERICAN)}
                                                                    data-toggle="tooltip"
                                                                    data-placement="bottom"
                                                                    title="American Express"
                                                                    disabled={disableAll}
                                                                    tabIndex="1"
                                                                />
                                                            </div>
                                                            <div className="pagos__methods ml-2">
                                                                <input
                                                                    type="image"
                                                                    src={OtrosPagos}
                                                                    className="btn btn-outline-warning"
                                                                    onClick={() => checkPerm('pago-otros', OTROS)}
                                                                    data-toggle="tooltip"
                                                                    data-placement="bottom"
                                                                    title="Otros métodos de pago"
                                                                    disabled={disableAll}
                                                                    tabIndex="1"
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="carousel-item">
                                                        <div className="pagos__methods--container">
                                                            <div className="pagos__methods">
                                                                <input
                                                                    type="image"
                                                                    src={Credito}
                                                                    className="btn btn-outline-danger"
                                                                    onClick={() => checkPerm('vender-a-credito', PAGO_CREDITO)}
                                                                    data-toggle="tooltip"
                                                                    data-placement="bottom"
                                                                    title="Crédito"
                                                                    disabled={disableAll || disableCredit}
                                                                    tabIndex="1"
                                                                />
                                                            </div>
                                                            <div className="pagos__methods ml-2">
                                                                <input
                                                                    type="image"
                                                                    src={Plin}
                                                                    className="btn btn-yape"
                                                                    onClick={handleTipoPago(PLIN)}
                                                                    data-toggle="tooltip"
                                                                    data-placement="bottom"
                                                                    title="Plin"
                                                                    disabled={disableAll}
                                                                    tabIndex="1"
                                                                />
                                                            </div>
                                                            <div className="pagos__methods ml-2">
                                                                <input
                                                                    type="image"
                                                                    src={Rappi}
                                                                    className="btn btn-fpay"
                                                                    onClick={handleTipoPago(RAPPI)}
                                                                    data-toggle="tooltip"
                                                                    data-placement="bottom"
                                                                    title="Rappi"
                                                                    disabled={disableAll}
                                                                    tabIndex="1"
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="carousel-item">
                                                        <div className="pagos__methods--container">
                                                            <div className="pagos__methods">
                                                                <input
                                                                    type="image"
                                                                    src={Tunki}
                                                                    className="btn btn-yape"
                                                                    onClick={handleTipoPago(TUNKI)}
                                                                    data-toggle="tooltip"
                                                                    data-placement="bottom"
                                                                    title="Tunki"
                                                                    disabled={disableAll}
                                                                    tabIndex="1"
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <a className="carousel-control-prev btn-atras" href="#carousel-menu-method-pagos"
                                                   role="button"
                                                   data-slide="prev">
                                                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                                                    <span className="sr-only">Previous</span>
                                                </a>
                                                <a className="carousel-control-next" href="#carousel-menu-method-pagos" role="button"
                                                   data-slide="next">
                                                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                                                    <span className="sr-only">Next</span>
                                                </a>
                                            </div>
                                        </div>
                                        <div className="info__input__container">
                                            <div className="input__container">
                                                <label>Vuelto</label>
                                                <input
                                                    className="input"
                                                    value={vuelto.toFixed(2)}
                                                    readOnly
                                                />
                                            </div>
                                        </div>
                                        <button
                                            className="pagos__boton"
                                            onClick={handlePagar}
                                            // disabled={!payload.detalles.length || totalPagado < totales.totalMonto}
                                        >
                                            PAGAR
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Grifos;
