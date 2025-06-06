import React, { useState, useEffect } from 'react';
import PagoSelector from '../componentes/PuntoVenta/PagoSelector';
import PagoDetalle from '../componentes/PuntoVenta/PagoDetalle';
import AccionesVenta from '../componentes/PuntoVenta/AccionesVenta';
import IslandSelector from '../componentes/PuntoVenta/IslandSelector';
import ClientPicker from '../componentes/invoice/ClientPicker';
import InvoiceInfoInput from '../componentes/invoice/InvoiceInfoInput';
import DetallesProductoPreventa from '../componentes/Preventas/DetallesProductoPreventa';
import { BOLETA, calcularTotales, FACTURA, IGV } from '../Global';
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

const Grifos = () => {
    const [isMobile, setIsMobile] = useState(false);
    const [payload, setPayload] = useState({ detalles: [] });
    const [totales, setTotales] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [addedFirstItem, setAddedFirstItem] = useState(false);
    const queryParams = new URLSearchParams(window.location.search);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);

        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        if (addedFirstItem) {
            onAddPreInvoice();
        }
    }, [addedFirstItem]);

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

        pfetch({
            fetch: {
                url: "/api/pre-invoice/add/v2",
                headers: { ...defaultPostHeaders() },
                method: "POST",
                body: JSON.stringify(tmpPayload)
            },
            before: () => setIsLoading(true),
            then: (v) => {
                alert("Venta agregada correctamente");
            },
            formErrors: (d) => {
                const error = _.isObject(d.data) ? d.data : { msg: d.data, pos: -1 };
                notificarError(error.msg);
                if (error.pos !== -1) {
                    $(`tr#det-${error.pos}`)
                        .addClass("alert alert-danger")
                        .focus();
                }

                if (error.msg.includes("stock")) {
                    $("#BtnReloadProds").click();
                }
            },
            error: () => notificarError("No se pudo agregar la venta"),
            finally: () => setIsLoading(false)
        });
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
                NombreProducto: item.descripcion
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
                            <PagoSelector />
                            <PagoDetalle />
                            <AccionesVenta />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Grifos;
