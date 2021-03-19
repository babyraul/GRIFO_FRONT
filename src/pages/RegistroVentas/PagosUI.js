import React from "react";
import DetallePago from "./DetallePago";
import printA4 from "../../helpers/A4";
import "./styles/Pagos.css";
import {
    FACTURA, BOLETA, VALE, round, EFECTIVO, MASTER, VISA, AMERICAN, OTROS, PAGO_CREDITO
} from "../../Global";
import LinkButton from "../../componentes/LinkButton";
import EfectivoImg from "./images/efectivo.png";
import Mastercard from "./images/mastercard.png";
import Visa from "./images/visa.png";
import American from "./images/american.png";
import OtrosPagos from "./images/otros.png";
import Credito from "./images/credito.png";
import Cliente from "./images/cliente.png";
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from "match-sorter";
import {BotonCancelar} from "../../componentes/Plantillas/Botones";

function listProductosCarrito(data) {
    return data.map(item => {
        return (
            <>
                <div className="items__carrito">
                    <card key={item.IdDetallePreventa} className="item__carrito">
                        <p>{item.Cantidad}</p>
                        <p>{item.NombreProducto}</p>
                        <p>{item.NombrePresentacion}</p>
                        <p>
                            {item.PrecioVenta.toLocaleString("en", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                            })}
                        </p>
                        <p>
                            {(item.PrecioVenta * item.Cantidad).toLocaleString("en", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                            })}
                        </p>
                    </card>
                </div>
            </>
        );
    });
}

function getDetallesPago(
    Pagos,
    updateMontoPago,
    updateReferenciaPago,
    handleFocus,
    updateFechaPago,
    IdPlazoCredito,
    plazosCredito,
    handlePagoEnterKeyUp,
    removePago
) {
    return Pagos.map((pago, index) => {
        return (
            <DetallePago
                IdTipoPago={pago.IdTipoPago}
                Monto={pago.Monto}
                Referencia={pago.Referencia}
                handleFocus={handleFocus}
                handleMontoPago={async function (event) {
                    await updateMontoPago(index, event.target.value);
                }}
                handleReferenciaPago={function (event) {
                    updateReferenciaPago(index, event.target.value);
                }}
                handleSelectPlazosCredito={async function (event) {
                    await updateFechaPago(index, event.target.value);
                }}
                PlazoCredito={pago.PlazoCredito}
                handlePagoEnterKeyUp={handlePagoEnterKeyUp}

                handleRemovePago={function () {
                    removePago(index);
                }}
            />
        );
    });
}

const PagosUI = props => {
    return (
        <>
            <div className="pagos__container" tabindex="-1">
                <div className="pagos">
                    <div className="preventa__container_data">
                        <div className="mb-3 d-flex justify-content-between align-items-center">
                            <BotonCancelar
                                to="/gestionpreventas"
                                title="Lista de Preventas Pendientes"
                                tabindex="0"
                            ></BotonCancelar>
                            <button
                                type="button"
                                className="boton__verdeClaro ml-1"
                                title="Editar Preventa"
                                onClick={() =>
                                    props.setRedirect("/preVentas/edit/" + props.IdPreventa)
                                }
                            >
                                <i className="fa fa-edit"></i>
                            </button>
                        </div>
                        <div className="preventa__cliente">
                            <input
                                type="image"
                                src={Cliente}
                                data-toggle="tooltip"
                                title="Datos del Cliente"
                                width="40px"
                                height="50px"
                                tabindex="0"
                            />
                            <div className="preventa__cliente--contenido">
                                <p>{props.preventa.Alias}</p>
                                <p>
                                    <strong>{props.preventa.NroTipoDocumento}</strong>
                                </p>
                                <p>{props.preventa.RazonSocial}</p>
                            </div>
                        </div>
                        <div className="preventa__carrito">
                            <ReactTable
                                tabindex="0"
                                id="table-productos-to-xls"
                                data={props.detallePreventa}
                                filterable
                                defaultFilterMethod={(filter, row) =>
                                    String(row[filter.id]) === filter.value
                                }
                                columns={[
                                    {
                                        columns: [
                                            {
                                                Header: "Descripción",
                                                id: "NombreProductoConPresentacion",
                                                accessor: d => d.NombreProductoConPresentacion,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, {
                                                        keys: ["NombreProductoConPresentacion"]
                                                    }),
                                                filterAll: true
                                            },
                                            {
                                                Header: "Cantidad",
                                                id: "Cantidad",
                                                accessor: d => d.Cantidad,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, {
                                                        keys: ["Cantidad"]
                                                    }),
                                                filterAll: true,
                                                getProps: (state, rowInfo, column) => {
                                                    return {
                                                        style: {
                                                            textAlign: "right"
                                                        }
                                                    };
                                                }
                                            },
                                            {
                                                Header: "Precio",
                                                id: "PrecioVenta",
                                                accessor: d => "S/ " + d.PrecioVenta.toLocaleString("en", {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2
                                                }),
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, {
                                                        keys: ["PrecioVenta"]
                                                    }),
                                                filterAll: true,
                                                getProps: (state, rowInfo, column) => {
                                                    return {
                                                        style: {
                                                            textAlign: "right"
                                                        }
                                                    };
                                                }
                                            }
                                        ]
                                    }
                                ]}
                                defaultPageSize={8}
                                className="-striped -highlight"
                                previousText="Anterior"
                                nextText="Siguiente"
                                noDataText="No se encontraron registros"
                                loadingText="Cargando..."
                                ofText="de"
                                rowsText="filas"
                                pageText="Página"
                                pageSizeOptions={[8, 20, 25, 50, 100]}
                            />
                        </div>
                    </div>

                    <div className="encabezado">
                        <div className="mt-1">PAGOS - {props.TipoModalidadPago}</div>
                        <div className="pagos__tipo--comprobante">
                            <button
                                type="button"
                                tabindex="0"
                                className={
                                    props.TipoComprobante === FACTURA
                                        ? "pagos__tipo--comprobante--item--active"
                                        : "pagos__tipo--comprobante--item"
                                }
                                value={props.TipoComprobante}
                                onClick={function () {
                                    props.handleTipoComprobante(2);
                                }}
                            >
                                Factura
                            </button>
                            <button
                                type="button"
                                tabindex="0"
                                className={
                                    props.TipoComprobante === BOLETA
                                        ? "pagos__tipo--comprobante--item--active"
                                        : "pagos__tipo--comprobante--item"
                                }
                                value={props.TipoComprobante}
                                onClick={function () {
                                    props.handleTipoComprobante(4);
                                }}
                            >
                                Boleta
                            </button>
                            <button
                                type="button"
                                tabindex="0"
                                className={
                                    props.TipoComprobante === VALE
                                        ? "pagos__tipo--comprobante--item--active"
                                        : "pagos__tipo--comprobante--item"
                                }
                                value={props.TipoComprobante}
                                onClick={function () {
                                    props.handleTipoComprobante(1);
                                }}
                            >
                                Vale
                            </button>
                        </div>
                        <div className="detalles__pago">
                            <div className="detalles__pago__item">
                                {getDetallesPago(
                                    props.Pagos,
                                    props.updateMontoPago,
                                    props.updateReferenciaPago,
                                    props.handleFocus,
                                    props.updateFechaPago,
                                    props.IdPlazoCredito,
                                    props.plazosCredito,
                                    props.handlePagoEnterKeyUp,
                                    props.removePago
                                )}
                            </div>
                        </div>
                        <div className="pagos__methods--container">
                            <div className="pagos__methods">
                                <input
                                    type="image"
                                    src={EfectivoImg}
                                    className="btn btn-outline-success"
                                    onClick={props.handleTipoPago(EFECTIVO)}
                                    data-toggle="tooltip"
                                    data-placement="bottom"
                                    title="Efectivo"
                                    tabindex="1"
                                    disabled={props.PagoEfectivoUnico}
                                    autoFocus
                                />
                            </div>
                            <div className="pagos__methods">
                                <input
                                    type="image"
                                    src={Mastercard}
                                    className="btn btn-outline-danger"
                                    onClick={props.handleTipoPago(MASTER)}
                                    data-toggle="tooltip"
                                    data-placement="bottom"
                                    title="Mastercard"
                                    tabindex="1"
                                />
                            </div>
                            <div className="pagos__methods">
                                <input
                                    type="image"
                                    src={Visa}
                                    className="btn btn-outline-primary"
                                    onClick={props.handleTipoPago(VISA)}
                                    data-toggle="tooltip"
                                    data-placement="bottom"
                                    title="Visa"
                                    tabindex="1"
                                />
                            </div>
                            <div className="pagos__methods">
                                <input
                                    type="image"
                                    src={American}
                                    className="btn btn-outline-info"
                                    onClick={props.handleTipoPago(AMERICAN)}
                                    data-toggle="tooltip"
                                    data-placement="bottom"
                                    title="American Express"
                                    tabindex="1"
                                />
                            </div>
                            <div className="pagos__methods">
                                <input
                                    type="image"
                                    src={OtrosPagos}
                                    className="btn btn-outline-warning"
                                    onClick={props.handleTipoPago(OTROS)}
                                    data-toggle="tooltip"
                                    data-placement="bottom"
                                    title="Otros métodos de pago"
                                    tabindex="1"
                                />
                            </div>
                            <div className="pagos__methods">
                                <input
                                    type="image"
                                    src={Credito}
                                    className="btn btn-outline-danger"
                                    onClick={props.handleTipoPago(PAGO_CREDITO)}
                                    data-toggle="tooltip"
                                    data-placement="bottom"
                                    title="Crédito"
                                    tabindex="1"
                                />
                            </div>
                        </div>
                        <div className="info__input__container">
                            <div className="input__container">
                                <label>Descuento</label>
                                <input
                                    className="input"
                                    aria-label="Soles"
                                    placeholder="0.00"
                                    value={props.Descuento}
                                    onChange={props.handleDescuento}
                                    type="number"
                                    onFocus={e => e.target.select()}
                                    tabindex="0"
                                />
                            </div>

                            <div className="input__container">
                                <label>Vuelto</label>
                                <input
                                    className="input"
                                    tabindex="0"
                                    aria-label="Soles"
                                    placeholder="0.00"
                                    readOnly
                                    value={
                                        props.Vuelto &&
                                        props.Vuelto.toLocaleString("en", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2
                                        })
                                    }
                                />
                            </div>
                            <div className="input__container">
                                <label>Observaciones</label>
                                <input
                                    className="input"
                                    aria-label="Observaciones"
                                    placeholder=""
                                    value={props.Observaciones}
                                    onChange={props.handleObservaciones}
                                    tabindex="0"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="totals__container">
                    <div className="totals__container--item">
                        <p value={props.TotalGravadas}>
                            <strong>
                                {props.TotalGravadas > 0 &&
                                "Gravado S/ " +
                                props.TotalGravadas.toLocaleString("en", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2
                                })}
                            </strong>
                        </p>
                        <p value={props.TotalInafectas}>
                            <strong>
                                {props.TotalInafectas > 0 &&
                                "Inafecto S/ " +
                                props.TotalInafectas.toLocaleString("en", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2
                                })}
                            </strong>
                        </p>
                        <p value={props.TotalExoneradas}>
                            <strong>
                                {props.TotalExoneradas > 0 &&
                                "Exonerado S/ " +
                                props.TotalExoneradas.toLocaleString("en", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2
                                })}
                            </strong>
                        </p>
                        <p value={props.Gratuitas}>
                            <strong>
                                {props.Gratuitas > 0 &&
                                "Gratuito S/ " +
                                props.Gratuitas.toLocaleString("en", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2
                                })}
                            </strong>
                        </p>

                        <p value={props.TotalICBPER}>
                            <strong>
                                {props.TotalICBPER > 0 &&
                                "ICBPER S/ " +
                                props.TotalICBPER.toLocaleString("en", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2
                                })}
                            </strong>
                        </p>
                        <p value={props.TotalIGV}>
                            <strong>
                                {props.TotalIGV > 0 &&
                                "IGV S/ " +
                                props.TotalIGV.toLocaleString("en", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2
                                })}
                            </strong>
                        </p>
                        <p>
                            <strong>
                                {props.ISC > 0 &&
                                "ISC S/ " +
                                props.ISC.toLocaleString("en", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2
                                })}
                            </strong>
                        </p>
                        <p>
                            <strong>
                                {props.IVAP > 0 &&
                                "IVAP S/ " +
                                props.IVAP.toLocaleString("en", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2
                                })}
                            </strong>
                        </p>
                    </div>

                    <div className="totals__container--item-total">
            <span>
              {"S/" + props.Total.toLocaleString("en", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2
              })}
            </span>
                    </div>

                    <div className="totals__container--item">
                        <p>
                            <strong>
                                {round(props.Total - props.TotalPagado, 2) > 0 &&
                                "Pendiente S/" +
                                round(props.Total - props.TotalPagado, 2).toLocaleString(
                                    "en",
                                    {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    }
                                )}
                            </strong>
                        </p>

                        <button
                            className="pagos__boton"
                            onClick={props.handlePagar}
                            tabindex="3"
                            hidden={
                                props.detallePreventa.lenght = 0 ?
                                    true : false
                            }
                            disabled={
                                props.TotalPagado >= props.Total && props.ClickPagar == true ?
                                    false : true
                            }
                        >
                            PAGAR
                        </button>
                        {props.Venta && (

                            <>
                                <button
                                    className="boton__verdeClaro--letras ml-1 ml-5"
                                    onClick={() =>
                                        props.printTicketVenta(props.Venta, props.DetallesVenta)
                                    }
                                    tabindex="4"
                                >
                                    Ticket <i className="fas fa-print"></i>
                                </button>
                                <LinkButton
                                    onClick={() => printA4(props.DetallesVenta, props.Venta)}
                                    className="boton__verdeOscuro--letras ml-1"
                                    to="/gestionpreventas"
                                    tabindex="5"
                                >
                                    A4 <i class="fas fa-print"></i>
                                </LinkButton>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default PagosUI;
