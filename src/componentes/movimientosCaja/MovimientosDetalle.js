import React from 'react';
//FormatoFecha
import Moment from 'react-moment';



class MovimientosDetalle extends React.Component{
    constructor(){
        super()
        this.state={
        }
        this.fechaFin = this.fechaFin.bind(this);
    }
    // fechas = (FechaInicio, FechaFin) => {
    //     if (FechaInicio == FechaFin){
    //         return "FechaInicio"
    //     } else {
    //         return (FechaInicio,FechaFin)
    //     }
    // }

    fechaFin = (fecha) => {
        if(fecha == null){
            return "En curso"
        } else {
            return fecha
        }
    }
    render(){
        const MovDetalle = this.props.state.data.movCajas.filter((obj) => {
            return obj.IdMovimientoCaja == this.props.state.IdMovimientos
        })
        const turnDetalle = this.props.state.dataTur.turnos.filter((obj) => {
            return obj.IdTurnoCaja == this.props.state.IdTurno
        })
        
        return(
            <div className="container">
                <div className="row justify-content-md-center">
                    <div className="col col-lg-12"  >
                         <p>
                            <a className="btn btn-primary" data-toggle="collapse" href="#multiCollapseExample1" role="button" aria-expanded="false" aria-controls="multiCollapseExample1">Turno</a>
                        </p>
                        <div className="collapse multi-collapse" id="multiCollapseExample1">
                            <div className="card cardEmpresas bg-light ">
                                {console.log(<Moment format="D MMMM YYYY">{turnDetalle[0].FechaInicio}</Moment>)}
                                <div className=" bg-dark text-white text-center card-header">TURNO: <Moment format="D MMMM YYYY">{turnDetalle[0].FechaInicio}</Moment> - USUARIO: {MovDetalle[0].Usuario}</div>
                                {/* {this.fechas(<Moment format="h:mm:ss a"> {turnDetalle[0].FechaInicio}</Moment>, <Moment format="h:mm:ss a"> {turnDetalle[0].FechaFin}</Moment>)} </div> */}
                                <div className="card-body">
                                    <div className="row form-group col-12">
                                        <div className="col-2">
                                            <label>Inicio: </label>
                                        </div>
                                        <div className="col-4">
                                            <label><Moment format="h:mm:ss a">{turnDetalle[0].FechaInicio}</Moment></label>
                                        </div>
                                        <div className="col-2">
                                            <label>Cierre:  </label>
                                        </div>
                                        <div className="col-4">
                                            <label> {this.fechaFin(turnDetalle[0].FechaFin)} </label>
                                        </div>
                                    </div>
                                    <div className="row form-group col-12">
                                        <div className="col-3">
                                            <label>Observación: </label>
                                        </div>
                                        <textarea rows="3" cols="9" className="col-9" disabled value={turnDetalle[0].Observacion}></textarea>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row form-group col-12"></div>
                <div className="row justify-content-md-center">
                    <div className="col col-lg-12"  >
                            <div className="card cardEmpresas bg-light ">
                                <div className=" bg-dark text-white text-center card-header">MOVIMIENTO</div>
                                <div className="card-body">
                                    <div className="row form-group col-12">
                                        <div className="col-2">
                                            <label>Hora: </label>
                                        </div>
                                        <div className="col-4">
                                            <label><Moment format="h:mm:ss a">{MovDetalle[0].FechaHora}</Moment></label>
                                        </div>
                                        <div className="col-2">
                                            <label>Fecha: </label>
                                        </div>
                                        <div className="col-4">
                                            <label><Moment format="D MMM YYYY">{MovDetalle[0].FechaHora}</Moment></label>
                                        </div>
                                    </div>

                                    <div className="row form-group col-12">
                                        <div className="col-3">
                                            <label>Aprobado por: </label>
                                        </div>
                                        <input type="text" className="col-3" disabled value={MovDetalle[0].Supervisor}></input>
                                        <div className="col-3">
                                            <label>Tipo: </label>
                                        </div>
                                        <input type="text" className="col-3" disabled value={MovDetalle[0].Tipo}></input>
                                    </div>

                                    <div className="row form-group col-12">
                                        <div className="col-3">
                                            <label>Monto: </label>
                                        </div>
                                        <input type="text" className="col-3" disabled value={MovDetalle[0].Monto}></input>
                                        <div className="col-3">
                                            <label>Saldo: </label>
                                        </div>
                                        <input type="text" className="col-3" disabled value={MovDetalle[0].Saldo}></input>
                                    </div>

                                    <div className="row form-group col-12">
                                        <div className="col-3">
                                            <label>Observación: </label>
                                        </div>
                                        <textarea rows="3" cols="9" className="col-9" disabled value={MovDetalle[0].Observacion}></textarea>
                                    </div>
                                    
                                </div>
                            </div>
                    </div>
                </div>
            </div>
        )
    }
}

export default MovimientosDetalle;