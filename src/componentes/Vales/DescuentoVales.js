import React from "react";
import {notificarError} from "../Almacenes/AlmacenNotify";

export default class DescuentoVales extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            checkAll: true,
            descuento: 0,
        }
        this.checkedDets = this.props.detalles.filter(d => d.checked);
        this.realizarDescuento = this.realizarDescuento.bind(this);
    }

    realizarDescuento(e) {
        if (this.state.descuento > 0)
            this.state.checkAll ? this.props.onDescontar(this.props.detalles, this.state.descuento)
                : this.props.onDescontar(this.checkedDets, this.state.descuento)
        else
            notificarError("El descuento no puede ser negativo y tiene que ser un número.")
    }

    render() {
        return (
            <div>
                {this.checkedDets.length !== this.props.detalles.length ? (
                    <div>
                        <ul>
                            {this.checkedDets.forEach(cd => <li
                                key={`cd_${cd.IdPresentacion}`}>{`${cd.descripcion} ${cd.unidadMedida}`}</li>)}
                        </ul>
                    </div>
                ) : (
                    <div>
                        <input type="check" checked={this.state.checkAll}
                               onClick={() => this.setState({checkAll: !this.state.checkAll})}/>
                    </div>
                )}
                <input placeholder="Descuento en porcentaje" type="number" min={0} max={100}
                       value={this.state.descuento}
                       onChange={e => this.setState({descuento: e.target.value})}/>

                <button onClick={this.realizarDescuento}>Realizar descuento</button>
            </div>
        )
    }
}
