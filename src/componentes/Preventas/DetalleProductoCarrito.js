import React from "react";
import {BotonRemovePequeño, BotonDown, BotonAddPequeño, BotonMenosPequeño} from "../Plantillas/Botones";
import {extractTwoDecimalsForNumber} from "../../helpers/calcularVenta";
import $ from "jquery";

class DetalleProductoCarrito extends React.Component {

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
        return (
            <React.Fragment>
                <div id="tableDetProdPreventa" className="preventa__carrito">
                    <table className="table table-hover">
                        <thead>
                        <tr>
                            <th className="tdDetallePreventa" style={{fontSize: '20px'}}>
                                <div className='inputDet'>CANTIDAD</div>
                                <div className='inputDet'>/ PRECIO</div>
                                <div className='inputDet'>/ TOTAL</div>
                                <div className='inputDet'></div>
                            </th>
                        </tr>
                        </thead>
                        <tbody id="IdDetProductoCarrito">
                        {this.props.detallePreventa.detalleItem.map(DetItem => {
                            return (
                                (DetItem.IdTipoStock == 2) ?
                                    (
                                        <tr key={
                                            "" + DetItem.IdStock + DetItem.IdTipoStock + DetItem.IdProducto +
                                            DetItem.IdPresentacion + DetItem.IdPrecioPlantilla + DetItem.IdPrecio +
                                            DetItem.IdAlmacen}
                                            bgcolor="#f78b2d"
                                            className="trDetallePreventa"
                                            onKeyUp={(e) => this.props.onSecretKeyPress(e, DetItem)}
                                        >
                                            <td style={{padding: 0}}>
                                                <div>
                                                    <div style={{fontSize: "14px"}} className="itemNombre">
                                                        <div>
                                                            {
                                                                DetItem.EsFacturable ? (
                                                                        DetItem.NombreProducto + " "
                                                                        + (DetItem.DescripcionUnidad || "") + (DetItem.NombrePresentacion || "")
                                                                    ) :
                                                                    (
                                                                        <strong>
                                                                            <p className="fw-bolder"
                                                                               style={{color: "#01a59c"}}>
                                                                                {DetItem.NombreProducto + " "
                                                                                + (DetItem.DescripcionUnidad || "") + " " + (DetItem.NombrePresentacion || "")}
                                                                            </p>
                                                                        </strong>
                                                                    )
                                                            }

                                                        </div>
                                                        <div className="tdDivDetallePreventaPrecios">
                                                            {this.props.venderConListaPrecios == 1 ?
                                                                (
                                                                    <select
                                                                        required
                                                                        className="mt-1 mr-1"
                                                                        value={DetItem.Precio}
                                                                        onChange={(e) => this.props.PrecioChange(e, DetItem)}
                                                                    >
                                                                        <option value={DetItem.PrecioMenor}>
                                                                            Menor/Lista
                                                                        </option>
                                                                        <option value={DetItem.PrecioFamiliar}>
                                                                            Familiar
                                                                        </option>
                                                                        <option value={DetItem.PrecioEspecial}>
                                                                            Especial
                                                                        </option>
                                                                    </select>
                                                                ) : null
                                                            }
                                                            Precio Costo:
                                                            {DetItem.PrecioCosto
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
                                                            value={DetItem.Cantidad}
                                                            onChange={e => this.props.InputCantidadDetalleChange(e, DetItem)}

                                                            onFocus={e => this.props.setActiveInput(e, DetItem, "Cantidad")} //cuando esta focus
                                                        />
                                                    </div>

                                                    <div className="inputDet">
                                                        <input
                                                            type="number"
                                                            style={{backgroundColor: "#01a59c", color: "white"}}
                                                            step="any"
                                                            min="0"

                                                            value={extractTwoDecimalsForNumber(DetItem.PrecioVenta)}

                                                            onChange={e => this.props.InputPrecioVentaChange(e, DetItem)}
                                                            name="PrecioVenta"
                                                            className="inputPrecioVentaDet"
                                                            onFocus={e => this.props.setActiveInput(e, DetItem, "PrecioVenta")}
                                                            onBlur={() => this.props.FindPrecioCosto(DetItem)}
                                                        />
                                                    </div>

                                                    <div className="itemTotal">
                                                        {DetItem.Simbolo}
                                                        {(DetItem.Total)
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
                                                                    this.props.RestarCantidadDet(DetItem)
                                                                }
                                                            />

                                                            <BotonAddPequeño
                                                                className="ml-2"
                                                                type="button"
                                                                title="Aumentar en 1"
                                                                onClick={(e) => {
                                                                    e.stopPropagation()
                                                                    this.props.AgregarCantidadDet(DetItem)
                                                                }
                                                                }
                                                            />

                                                            <BotonRemovePequeño
                                                                className="ml-2"
                                                                type="button"
                                                                title="Quitar item"
                                                                onClick={() =>
                                                                    this.props.RemoveProductoInList(DetItem)
                                                                }
                                                            />

                                                            <BotonDown
                                                                className="ml-2"
                                                                onClick={() => this.props.handleOpenModalDescuento(DetItem)}
                                                                title="Descuento"
                                                            />

                                                        </div>
                                                    </div>

                                                </div>

                                            </td>
                                        </tr>
                                    ) :
                                    (
                                        <tr key={
                                            "" + DetItem.IdStock + DetItem.IdTipoStock + DetItem.IdProducto +
                                            DetItem.IdPresentacion + DetItem.IdPrecioPlantilla + DetItem.IdPrecio +
                                            DetItem.IdAlmacen}
                                            className="trDetallePreventa"
                                            onKeyUp={(e) => this.props.onSecretKeyPress(e, DetItem)}
                                        >
                                            <td style={{padding: 0}}>
                                                <div>
                                                    <div style={{fontSize: "14px"}} className="itemNombre">
                                                        <div>
                                                            {
                                                                DetItem.EsFacturable ? (
                                                                        DetItem.NombreProducto + " "
                                                                        + (DetItem.DescripcionUnidad || "") + " " + (DetItem.NombrePresentacion || "")
                                                                    ) :
                                                                    (

                                                                        <strong>
                                                                            <p className="fw-bolder"
                                                                               style={{color: "#01a59c"}}>
                                                                                {DetItem.NombreProducto + " "
                                                                                + (DetItem.DescripcionUnidad || "") + " " + (DetItem.NombrePresentacion || "")}
                                                                            </p>
                                                                        </strong>

                                                                    )
                                                            }
                                                        </div>
                                                        <div className="tdDivDetallePreventaPrecios">
                                                            {this.props.venderConListaPrecios == 1 ?
                                                                (
                                                                    <select
                                                                        required
                                                                        className="mt-1 mr-1"
                                                                        value={DetItem.Precio}
                                                                        onChange={(e) => this.props.PrecioChange(e, DetItem)}
                                                                    >
                                                                        <option value={DetItem.PrecioMenor}>
                                                                            Menor/Lista
                                                                        </option>
                                                                        <option value={DetItem.PrecioFamiliar}>
                                                                            Familiar
                                                                        </option>
                                                                        <option value={DetItem.PrecioEspecial}>
                                                                            Especial
                                                                        </option>
                                                                    </select>
                                                                ) : null
                                                            }
                                                            Precio Costo:
                                                            {DetItem.PrecioCosto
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
                                                            value={DetItem.Cantidad}
                                                            onChange={e => this.props.InputCantidadDetalleChange(e, DetItem)}
                                                            onFocus={e => this.props.setActiveInput(e, DetItem, "Cantidad")} //cuando esta focus
                                                        />
                                                    </div>

                                                    <div className="inputDet">
                                                        <input
                                                            type="number"
                                                            style={{backgroundColor: "#01a59c", color: "white"}}
                                                            step="any"
                                                            min="0"
                                                            value={extractTwoDecimalsForNumber(DetItem.PrecioVenta)}
                                                            onChange={e => this.props.InputPrecioVentaChange(e, DetItem)}
                                                            name="PrecioVenta"
                                                            className="inputPrecioVentaDet"
                                                            onFocus={e => this.props.setActiveInput(e, DetItem, "PrecioVenta")}
                                                            onBlur={() => this.props.FindPrecioCosto(DetItem)}
                                                        />
                                                    </div>

                                                    <div className="itemTotal">
                                                        {DetItem.Simbolo}
                                                        {(DetItem.Total)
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
                                                                    this.props.RestarCantidadDet(DetItem)
                                                                }
                                                            />

                                                            <BotonAddPequeño
                                                                className="ml-2"
                                                                type="button"
                                                                title="Aumentar en 1"
                                                                onClick={(e) => {
                                                                    e.stopPropagation()
                                                                    this.props.AgregarCantidadDet(DetItem)
                                                                }
                                                                }
                                                            />

                                                            <BotonRemovePequeño
                                                                className="ml-2"
                                                                type="button"
                                                                title="Quitar item"
                                                                onClick={() =>
                                                                    this.props.RemoveProductoInList(DetItem)
                                                                }
                                                            />

                                                            <BotonDown
                                                                className="ml-2"
                                                                onClick={() => this.props.handleOpenModalDescuento(DetItem)}
                                                                title="Descuento"
                                                            />

                                                        </div>
                                                    </div>

                                                </div>

                                            </td>

                                        </tr>
                                    )
                            );
                        })}
                        </tbody>
                    </table>
                </div>
            </React.Fragment>
        );
    }
}

export default DetalleProductoCarrito;
