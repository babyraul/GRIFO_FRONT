import React from "react";
import {decimalAdjust} from "../../Global";
import Modal from "../Modal";
import DescuentoVales from "./DescuentoVales";

export default class TablaDetalleVales extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            dets: this.props.detalles.map(d => {
                return {...d, checked: false}
            }),
            showModalDesc: false,
        }
        this.onCheckItem = this.onCheckItem.bind(this);
        this.onDescontar = this.onDescontar.bind(this);
    }

    onCheckItem(item) {
        let dets = [...this.state.items];
        let i = dets.indexOf(item);
        item.checked = true;
        dets[i] = item;
        this.setState({dets: dets})
    }

    onDescontar(dets, descuento) {
        this.props.onDescontar(dets, descuento);
    }

    render() {
        const {dets} = this.state;
        return (
            <>
                {dets.length > 0 ? (
                    <button onClick={() => this.setState({showModalDesc: true})}>
                        Descuento
                    </button>
                ) : null}

                <table className="table table-hover">
                    <thead>
                    <tr>
                        <td>Presentación</td>
                        <td>Cantidad</td>
                        <td>Precio venta</td>
                        <td>Total</td>
                        <td>Opciones</td>
                    </tr>
                    </thead>
                    <tbody>
                    {dets.length > 0 ? (dets.map((d) => {
                        return (
                            <tr key={d.IdPresentacion}>
                                <td>
                                    {d.descripcion} {d.unidadMedida}
                                </td>
                                <td>
                                    {d.Cantidad}
                                </td>
                                <td>
                                    <input disabled={isLoading}
                                           onBlur={e => this.onBlurInputPrecio(e, d)}
                                           onChange={e => this.InputPrecioVentaChange(e, d)} type="number"
                                           value={decimalAdjust('floor', d.PrecioVenta, -2)}/>
                                </td>
                                <td>
                                    {d.Simbolo}
                                    {decimalAdjust('floor', d.Total, -2)}
                                </td>
                                <td>
                                    <input onClick={() => this.onCheckItem(d)} type="check" checked={d.checked}/>
                                </td>
                            </tr>
                        )
                    })) : ("No existen productos facturables en los vales seleccionados.")}

                    </tbody>
                </table>
                <Modal onClose={() => this.setState({showModalDesc: false})} isOpen={this.state.showModalDesc}>
                    <DescuentoVales detalles={this.state.dets} onDescontar={this.onDescontar}/>
                </Modal>
            </>
        );
    }

}
