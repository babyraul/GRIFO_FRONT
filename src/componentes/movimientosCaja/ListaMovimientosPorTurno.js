import React from 'react';
import Moment from 'react-moment';
import 'moment/locale/es';
import "../styles/ListaMovimientos.css"
import {BotonInformacion} from "../Plantillas/Botones";

class ListMovimientos extends React.Component {

    render() {
        let verTipoMov = this.props.verTipoMov === undefined || this.props.verTipoMov === null ? true : Boolean(this.props.verTipoMov);
        console.log(verTipoMov)
        return (
            <React.Fragment>
                <div id="tableProdPreventa" className="lista_productos">
                    <div className="lista_productos__item">
                        <table className="table table-hover">
                            <thead>
                            <tr>
                                <th hidden={!this.props.state.btnVerDetallesMov}>Detalles</th>
                                <th>Día</th>
                                <th>Hora</th>
                                <th hidden={!verTipoMov}>Tipo</th>
                                <th>Monto</th>
                                <th>Observacion</th>
                            </tr>
                            </thead>
                            <tbody>
                            {
                                this.props.state.data.movCajas.map((obj) => {
                                    if (this.props.state.btnVerDetallesMov === false) {
                                        return (
                                            <tr className="prodPreventaTr" key={obj.IdMovimientoCaja}>
                                                <td><Moment locale="es" format="DD-MMM-YYYY">{obj.FechaHora}</Moment>
                                                </td>
                                                <td><Moment languaje="es-ES" format="h:mm:ss a">{obj.FechaHora}</Moment>
                                                </td>
                                                {verTipoMov ? (<td>{obj.Tipo}</td>) : null}
                                                <td>s/. {obj.Monto}</td>
                                                <td>{obj.Observacion}</td>
                                            </tr>)
                                    } else {
                                        return (
                                            <tr className="prodPreventaTr" key={obj.IdMovimientoCaja}>
                                                <td>
                                                    <BotonInformacion onClick={this.props.handleClickNuevo}
                                                                      name="IdMovimientos"
                                                                      value={obj.IdMovimientoCaja}/>

                                                </td>
                                                <td><Moment locale="es" format="DD-MMM-YYYY">{obj.FechaHora}</Moment>
                                                </td>
                                                <td><Moment locale="es-ES" format="h:mm:ss a">{obj.FechaHora}</Moment>
                                                </td>
                                                {verTipoMov ? (<td>{obj.Tipo}</td>) : null}
                                                <td>S/. {obj.Monto}</td>
                                                <td>{obj.Observacion}</td>

                                            </tr>)
                                    }

                                })
                            }
                            </tbody>
                        </table>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

export default ListMovimientos;
