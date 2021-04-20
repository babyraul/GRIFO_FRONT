import React from "react";
import $ from "jquery";
import {extractTwoDecimalsForNumber} from "../../helpers/calcularVenta";
import {BotonAddPequeño, BotonDown, BotonMenosPequeño, BotonRemovePequeño} from "../Plantillas/Botones";


export default class DetallesProductoPreventa extends React.Component {

    constructor(props) {
        super(props);
    }

    componentDidUpdate(prevProps, prevState, snapshot) {
        let divCarrito = $("#tableDetProdPreventa");
        let rows = $("#IdDetProductoCarrito").find('tr');
        if (rows.length >= 6)
            divCarrito.scrollTop(divCarrito.prop('scrollHeight'))
    }

    render() {
        console.log(this.props.detalles)

        return (
            <div id="tableDetProdPreventa" className="preventa__carrito">
                <table className="table table-hover">
                    <thead>
                    <tr>
                        <th className="tdDetallePreventa" style={{fontSize: '20px'}}>
                            <div className='inputDet'>CANTIDAD</div>
                            <div className='inputDet'>/ PRECIO</div>
                            <div className='inputDet'>/ TOTAL</div>
                            <div className='inputDet'/>
                        </th>
                    </tr>
                    </thead>
                    <tbody id="IdDetProductoCarrito">
                    {
                        this.props.detalles.map(det => {
                            return (
                                <tr key={`det-${det.IdPresentacion}`}
                                    bgcolor={this.props.conStockChecked ? "" : "#f78b2d"}
                                    className="trDetallePreventa"
                                    onKeyUp={(e) => this.props.onSecretKeyPress(e, det)}
                                >
                                    <td style={{padding: 0}}>
                                        <div>
                                            <div style={{fontSize: "14px"}} className="itemNombre">
                                                <div>
                                                    {
                                                        det.esFacturable ? `${det.descripcion} ${det.unidadMedida}`
                                                            :
                                                            (
                                                                <strong>
                                                                    <p className="fw-bolder"
                                                                       style={{color: "#01a59c"}}>
                                                                        `${det.descripcion} ${det.unidadMedida}`
                                                                    </p>
                                                                </strong>
                                                            )
                                                    }

                                                </div>
                                                <div className="tdDivDetallePreventaPrecios">
                                                    {this.props.venderConListaPrecios === 1 ?
                                                        (
                                                            <select
                                                                required
                                                                className="mt-1 mr-1"
                                                                value={det.Precio}
                                                                onChange={(e) => this.props.PrecioChange(e, det)}
                                                            >
                                                                <option value={det.PrecioMenor.Precio}>
                                                                    Menor/Lista
                                                                </option>
                                                                <option value={det.PrecioFamiliar.Precio}>
                                                                    Familiar
                                                                </option>
                                                                <option value={det.PrecioEspecial.Precio}>
                                                                    Especial
                                                                </option>
                                                            </select>
                                                        ) : null
                                                    }
                                                    Precio Costo:
                                                    {det.PrecioCosto.Precio
                                                        .toLocaleString("en-GB", {
                                                            minimumFractionDigits: 2,
                                                            maximumFractionDigits: 2
                                                        })}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="tdDetallePreventa">

                                            <div className="inputDet">
                                                <input
                                                    type="number"
                                                    style={{backgroundColor: "rgb(53,96,90,0.18)"}}
                                                    step="any"
                                                    min="0"
                                                    max="999999.999999"
                                                    name="Cantidad"
                                                    className="inputCantidadDet"
                                                    value={det.Cantidad}
                                                    onChange={e => this.props.InputCantidadDetalleChange(e, det)}

                                                    onFocus={e => this.props.setActiveInput(e, det, "Cantidad")} //cuando esta focus
                                                />
                                            </div>

                                            <div className="inputDet">
                                                <input
                                                    type="number"
                                                    style={{backgroundColor: "#01a59c", color: "white"}}
                                                    step="any"
                                                    min="0"
                                                    value={extractTwoDecimalsForNumber(det.PrecioVenta)}
                                                    onChange={e => this.props.InputPrecioVentaChange(e, det)}
                                                    name="PrecioVenta"
                                                    className="inputPrecioVentaDet"
                                                    onFocus={e => this.props.setActiveInput(e, det, "PrecioVenta")}
                                                    onBlur={() => this.props.FindPrecioCosto(det)}
                                                />
                                            </div>

                                            <div className="itemTotal">
                                                {det.Simbolo}
                                                {(det.Total)
                                                    .toLocaleString('en-GB', {
                                                        minimumFractionDigits: 2,
                                                        maximumFractionDigits: 2
                                                    })}
                                            </div>

                                            <div>

                                                <div className="tdDivDetallePreventa">
                                                    <BotonMenosPequeño
                                                        className="ml-2"
                                                        type="button"
                                                        title="Disminuir en 1"
                                                        onClick={() =>
                                                            this.props.RestarCantidadDet(det)
                                                        }
                                                    />

                                                    <BotonAddPequeño
                                                        className="ml-2"
                                                        type="button"
                                                        title="Aumentar en 1"
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                            this.props.AgregarCantidadDet(det)
                                                        }
                                                        }
                                                    />

                                                    <BotonRemovePequeño
                                                        className="ml-2"
                                                        type="button"
                                                        title="Quitar item"
                                                        onClick={() =>
                                                            this.props.RemoveProductoInList(det)
                                                        }
                                                    />

                                                    <BotonDown
                                                        className="ml-2"
                                                        onClick={() => this.props.handleOpenModalDescuento(det)}
                                                        title="Descuento"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            )
                        })
                    }
                    </tbody>
                </table>
            </div>
        );
    }

}
