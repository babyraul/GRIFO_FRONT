import React from "react";


export default class UpdateCostJobForm extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            payload: {},
            loading: false
        }
    }

    render() {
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
                        <div className="form-group">

                        </div>
                    </div>
                </div>

            </>
        );
    }
}
