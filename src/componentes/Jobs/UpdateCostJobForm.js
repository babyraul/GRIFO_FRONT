import React from "react";
import PresentacionPicker from "../PresentacionePicker";


export default class UpdateCostJobForm extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            payload: {},
            loading: false
        }
    }

    render() {
        const {payload, isLoading} = this.state
        return (
            <>
                <div className="row">
                    <div className="col-sm">
                        <div className="form-group">
                            <label>Fecha de inicio</label>
                            <input onChange={e => this.setState((state, props) => {
                                const value = e.target.value
                                return {
                                    payload: {
                                        ...state.payload,
                                        fechaInicio: value
                                    }
                                }
                            })} type="date" className="form-control"/>
                            <input onChange={e => this.setState((state, props) => {
                                const value = e.target.value
                                return {
                                    payload: {
                                        ...state.payload,
                                        horaInicio: value
                                    }
                                }
                            })} type="time" className="form-control"/>
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-sm">
                        <div className="form-group">
                            <label>Fecha de fin</label>
                            <input onChange={e => this.setState((state, props) => {
                                const value = e.target.value
                                return {
                                    payload: {
                                        ...state.payload,
                                        fechaFin: value
                                    }
                                }
                            })} type="date" className="form-control"/>
                            <input onChange={e => this.setState((state, props) => {
                                const value = e.target.value
                                return {
                                    payload: {
                                        ...state.payload,
                                        horaFin: value
                                    }
                                }
                            })} type="time" className="form-control"/>
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-sm">
                        <PresentacionPicker onChangePresentacion={(ids) => {
                            console.log(ids)
                        }}/>
                    </div>
                </div>

                <div className="row">
                    <div className="col-sm">
                        <table className="table table-hover">
                            <thead>
                            <tr>
                                <th>#</th>
                                <th>Nombre</th>
                                <th>Precio inicial</th>
                                <th>Precio final</th>
                                <th>Quitar</th>
                            </tr>
                            </thead>
                            <tbody>
                            {(payload.items || []).map((d, i) => <tr key={d.value}>
                                <td>{i + 1}</td>
                                <td>{d.label}</td>
                                <td>{d.precios[0].Precio}</td>
                                <td>
                                    <input type="number" value={d.precio}/>
                                </td>
                            </tr>)}
                            </tbody>
                        </table>
                    </div>
                </div>

            </>
        );
    }
}
