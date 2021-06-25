import React from "react";
import {BotonAperturar} from "../Plantillas/Botones";

class TurnoApertura extends React.Component {
    render() {
        return (
            <React.Fragment>
                <form>
                    <div className="">
                        <div className="mt-4">
                            <b className="ml-2 mt-4 mr-2">Caja: </b>
                            <div className="input__Almacen mr-2 ml-2">
                                <select required className="input__linea mt-2 ml-2 mr-2 col-11" name="IdCaja"
                                        onChange={this.props.handleChange} value={this.props.state.IdCaja}>{
                                    this.props.state.dataC.Cajas.map((obj) => {
                                        return <option key={obj.IdCaja} value={obj.IdCaja}>{obj.Nombre}</option>
                                    })}
                                </select>
                            </div>
                        </div>

                        <div className="">
                            <b className="ml-2 mt-4 mr-2">Monto Apertura: </b>
                            <div className="input__Almacen mr-2 ml-2">
                                <input
                                    name="MontoInicial"
                                    className="input__linea mt-2 ml-2 mr-2 col-11"
                                    type="number" step="any" min="0"
                                    value={this.props.state.MontoInicial}
                                    onFocus={(e) => e.target.select()}
                                    onChange={this.props.handleChange}
                                    onBlur={this.props.montoAperturaVacio}
                                />
                            </div>
                        </div>

                        <div className="almacenDiv">
                            <b className="ml-2 mt-4 mr-2">Observación: </b>
                            <div className="input__Almacen mr-2 ml-2">
                                <input
                                    type="text"
                                    name="ObservacionApertura"
                                    className="input__linea mt-2 ml-2 mr-2 col-11"
                                    value={this.props.state.ObservacionApertura}
                                    onChange={this.props.handleChange}
                                />
                            </div>
                        </div>
                        <div align="center" className="mb-2">
                            <BotonAperturar title="Aperturar Caja"
                                            className="ml-4 mt-2"
                                            type="button"
                                            onClick={this.props.AperturarTurno}/>
                        </div>
                    </div>
                </form>
            </React.Fragment>
        )
    }
}
