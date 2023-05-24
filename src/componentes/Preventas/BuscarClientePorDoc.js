import React from "react";
import {BotonAddCliente2, BotonSearchCliente2, BotonCancelar} from "../Plantillas/Botones";
import _ from 'lodash';

class BuscarClientePorDoc extends React.Component {
    render() {
        return (

            <div className="preventa__cliente mt-5 row overflow-movil ml-0 mr-0" style={this.props.style}>
                {/* <div className="col-12 mb-3">
                        <BotonCancelar
                            hidden={_.isUndefined(this.props.hideGoBack) ? false : (this.props.hideGoBack)}
                            onClick={this.props.goBack}
                            className="mr-2"
                        />
                    </div> */}
                <div className="col-12 p-0 m-auto">
                <div className="col-12 col-lg-4 offset-lg-8 mt-3 caja-ruc-movil"  style={{position: "absolute", padding:"0"}}>
                    <input
                        className="caja-fondo-blanco-m-2 letra-movil"
                        style={{ width: "100%", height:"43px", boxShadow:"none", borderRadius: "0 15px 15px 0", paddingTop:"10px",paddingBottom:"10px"}}
                        name="Documento"
                        onChange={this.props.DocChange}
                        type="text"
                        value={this.props.Documento}
                        placeholder="DNI/RUC"
                        required
                        onFocus={(e) => this.props.setActiveInputDoc(e, "Documento")}
                    />
                </div>
                    <div className="col-12 p-0">
                        <div className="col-12 row m-auto">
                            <div className="col-12 col-lg-6">
                                <BotonAddCliente2
                                    hidden={_.isUndefined(this.props.hideAddCliente) ? false : (this.props.hideAddCliente)}
                                    onClick={this.props.handleClickNuevo}
                                    title="Nuevo Cliente" style={{ width: "100%", height: "45px" }} className="mt-3"
                                />
                            </div>
                            <div className="col-12 col-lg-6">
                                <BotonSearchCliente2
                                    hidden={_.isUndefined(this.props.hideSearchCliente) ? false : (this.props.hideSearchCliente)}
                                    style={{ width: "100%", height: "45px" }}
                                    onClick={this.props.handleClickBuscar}
                                    title="Buscar Cliente en la lista"
                                    className="mt-3"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="col-12 caja-descripcion caja-fondo-blanco-m-2" style={{paddingTop: "0", paddingBottom: "0"}}>

                        {this.props.aliasAsText ? (
                            <div className="col-12 mt-3 p-0">
                                <textarea
                                    style={{ width: "100%", borderBottom: "2px solid #464646" }}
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
                </div>
            </div>

        );
    }
}

export default BuscarClientePorDoc;
