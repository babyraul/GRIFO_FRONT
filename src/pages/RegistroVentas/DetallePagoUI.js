import React from "react";
import "./styles/DetallePago.css";
import {
    EFECTIVO,
    MASTER,
    POS,
    AMERICAN,
    OTROS,
    PAGO_CREDITO,
    FPAY, decimalAdjust, PLIN, RAPPI, TUNKI, YAPE
} from "../../Global";
import EfectivoImg from "./images/efectivo.png";
import Mastercard from "./images/mastercard.png";
import Pos from "./images/pos-icon.png";
import American from "./images/american.png";
import OtrosPagos from "./images/otros.png";
import Credito from "./images/credito.png";
import Fpay from "./images/fpy.jpeg";
import Yape from "./images/yape.png";
import Plin from "./images/plin logo.png";
import Rappi from "./images/rappi logo.png";
import Tunki from "./images/tunki logo.png";
import moment from "moment";

// Mapeo de imágenes para evitar duplicación
const paymentImages = {
    [EFECTIVO]: { src: EfectivoImg, className: "btn-outline-success" },
    [MASTER]: { src: Mastercard, className: "btn-outline-danger" },
    [POS]: { src: Pos, className: "btn-outline-secondary" },
    [AMERICAN]: { src: American, className: "btn-outline-info" },
    [OTROS]: { src: OtrosPagos, className: "btn-outline-warning" },
    [PAGO_CREDITO]: { src: Credito, className: "btn-outline-danger" },
    [FPAY]: { src: Fpay, className: "btn-outline-danger" },
    [PLIN]: { src: Plin, className: "btn-outline-info" },
    [RAPPI]: { src: Rappi, className: "btn-outline-warning" },
    [TUNKI]: { src: Tunki, className: "btn-outline-danger" },
    [YAPE]: { src: Yape, className: "btn-outline-danger" },
};

const DetallePagoUI = props => {
    const paymentImage = paymentImages[props.IdTipoPago];
    
    // Renderizar botón de eliminar
    const renderDeleteButton = () => (
        props.IdTipoPago === FPAY ? (
            <div className="invisible">
                <button
                    type="button"
                    className="boton__outline-pequeno--r"
                    onClick={props.handleRemovePago}
                >
                    <i className="fas fa-trash-alt"/>
                </button>
            </div>
        ) : (
            <button
                type="button"
                className="boton__outline-pequeno--r"
                onClick={props.handleRemovePago}
            >
                <i className="fas fa-trash-alt"/>
            </button>
        )
    );

    return (
        <div className="detalle__pago">
            {/* Versión Desktop */}
            <div className="items__detalle__pago botones-desk">
                {paymentImage && (
                    <input
                        type="image"
                        src={paymentImage.src}
                        className={`btn ${paymentImage.className} item__detalle__pago--img`}
                        alt={`Tipo pago ${props.IdTipoPago}`}
                    />
                )}
                
                <input
                    className="item__detalle__pago"
                    type="number"
                    autoFocus
                    onFocus={props.handleFocus}
                    placeholder="Monto"
                    value={decimalAdjust('round', props.Monto, -2)}
                    onChange={props.handleMontoPago}
                    tabIndex="2"
                    onKeyDown={props.handlePagoEnterKeyUp}
                    style={{width: "25%"}}
                />

                {props.IdTipoPago !== PAGO_CREDITO ? (
                    <input
                        type="text"
                        className="item__detalle__pago"
                        placeholder="Ref."
                        value={props.Referencia}
                        onChange={props.handleReferenciaPago}
                        style={{width: "25%"}}
                    />
                ) : (
                    <input
                        type="date"
                        className="item__detalle__pago"
                        value={moment(props.fechaPago).format("YYYY-MM-DD")}
                        onChange={props.handleSelectPlazosCredito}
                        style={{width: "25%"}}
                    />
                )}

                {renderDeleteButton()}
            </div>

            {/* Versión Mobile */}
            <div className="items__detalle__pago botones-resp">
                {paymentImage && (
                    <input
                        type="image"
                        src={paymentImage.src}
                        className={`btn ${paymentImage.className} item__detalle__pago--img`}
                        alt={`Tipo pago ${props.IdTipoPago}`}
                        style={{margin: "1.5rem 0 0 0"}}
                    />
                )}
                
                <div className="card" style={{padding: "15px", width: "100%"}}>
                    <div className="row">
                        <div className="col-8">
                            <input
                                className="item__detalle__pago w-100"
                                style={{margin: "0"}}
                                type="number"
                                autoFocus
                                onFocus={props.handleFocus}
                                placeholder="Monto"
                                value={decimalAdjust('round', props.Monto, -2)}
                                onChange={props.handleMontoPago}
                                tabIndex="2"
                                onKeyDown={props.handlePagoEnterKeyUp}
                            />
                        </div>
                        <div className="col-4 pt-1">
                            {props.IdTipoPago === FPAY ? (
                                <div className="invisible">
                                    <button
                                        type="button"
                                        className="boton__outline-pequeno--r"
                                        onClick={props.handleRemovePago}
                                    >
                                        <i className="fas fa-trash-alt"/>
                                    </button>
                                </div>
                            ) : (
                                <div className="d-flex justify-content-end">
                                    <button
                                        type="button"
                                        className="boton__outline-pequeno--r"
                                        onClick={props.handleRemovePago}
                                    >
                                        <i className="fas fa-trash-alt"/>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                    
                    {/* Campo de referencia/fecha para móvil */}
                    <div className="row mt-3">
                        <div className="col-12">
                            {props.IdTipoPago !== PAGO_CREDITO ? (
                                <input
                                    type="text"
                                    className="item__detalle__pago w-100"
                                    placeholder="Ref."
                                    value={props.Referencia}
                                    onChange={props.handleReferenciaPago}
                                />
                            ) : (
                                <input
                                    type="date"
                                    className="item__detalle__pago w-100"
                                    value={moment(props.fechaPago).format("YYYY-MM-DD")}
                                    onChange={props.handleSelectPlazosCredito}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DetallePagoUI;