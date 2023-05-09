import React from "react";
import {BotonAddCliente2, BotonSearchCliente2, BotonCancelar} from "../Plantillas/Botones";
import _ from 'lodash';

class BuscarClientePorDoc extends React.Component {
    render() {
        return (

            <div className="preventa__cliente mt-1 row" style={this.props.style}>
                <div className="col-12 row m-auto">
                    <div className="col-md-6 col-12 mb-3">
                        <BotonCancelar
                            hidden={_.isUndefined(this.props.hideGoBack) ? false : (this.props.hideGoBack)}
                            onClick={this.props.goBack}
                            className="mr-2"
                        />
                    </div>
                    <div className="col-md-6 col-12 row m-auto">
                        <div className="col-6">
                            <BotonAddCliente2
                                hidden={_.isUndefined(this.props.hideAddCliente) ? false : (this.props.hideAddCliente)}
                                onClick={this.props.handleClickNuevo}
                                title="Nuevo Cliente" className="h-100"
                            />
                        </div>
                        <div className="col-6">
                            <BotonSearchCliente2
                                hidden={_.isUndefined(this.props.hideSearchCliente) ? false : (this.props.hideSearchCliente)}
                                className="ml-2 mr-2 h-100"
                                onClick={this.props.handleClickBuscar}
                                title="Buscar Cliente en la lista"
                            />
                        </div>
                    </div>
                </div>
                <div className="col-12 mt-3">
                <input
                    className="DocClientePreventa mr-2"
                    style={{width: "100%"}}
                    name="Documento"
                    onChange={this.props.DocChange}
                    type="text"
                    value={this.props.Documento}
                    placeholder="DNI/RUC"
                    required
                    onFocus={(e) => this.props.setActiveInputDoc(e, "Documento")}
                />
                </div>
                {this.props.aliasAsText ? (
                        <div className="col-12 mt-3">
                        <textarea
                            style={{width: "100%", borderBottom: "2px solid #464646"}}
                            placeholder={this.props.placeholder}
                            name="Alias"
                            className="DocClientePreventa mr-2"
                            onChange={this.props.AliasChange}>{this.props.Alias}</textarea></div>
                    )
                    : (<input
                        hidden={_.isUndefined(this.props.hideAlias) ? false : (this.props.hideAlias)}
                        className={this.props.aliasClass || "inputAlias"}
                        name="Alias"
                        onChange={this.props.AliasChange}
                        type="text"
                        value={this.props.Alias}
                        style={this.props.aliasStyle || {}}
                        placeholder={this.props.placeholder || "Alias (opcional)"}
                    />)
                }
            </div>

        );
    }
}

export default BuscarClientePorDoc;
