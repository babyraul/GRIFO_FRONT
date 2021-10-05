import React from "react";
import {BotonAddCliente, BotonSearchCliente} from "../Plantillas/Botones";
import _ from "lodash";

export default class ClientPicker extends React.Component {


    constructor(props) {
        super(props);

    }

    render() {
        return (
            <div>
                <BotonAddCliente
                    hidden={_.isUndefined(this.props.hideAddCliente) ? false : (this.props.hideAddCliente)}
                    onClick={this.props.handleClickNuevo}
                    title="Nuevo Cliente"
                />
                <BotonSearchCliente
                    hidden={_.isUndefined(this.props.hideSearchCliente) ? false : (this.props.hideSearchCliente)}
                    className="ml-2 mr-2"
                    onClick={this.props.handleClickBuscar}
                    title="Buscar Cliente en la lista"
                />
            </div>
        );
    }

}
