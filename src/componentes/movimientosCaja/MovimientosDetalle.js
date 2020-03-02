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
        // const turnDetalle = this.props.state.dataTur.turnos.filter((obj) => {
        //     return obj.IdTurnoCaja == this.props.state.IdTurno
        // })
        
        return(
            <React.Fragment>
                <div className="almacenForm">
                    <div className="almacenDiv">
                        <div className="input__Almacen">
                            <b className="ml-4"> Hora: {MovDetalle[0].FechaHora ?<Moment format="h:mm:ss a">{MovDetalle[0].FechaHora}</Moment>:""}</b>
                        </div>
                    </div>
                    <div className="almacenDiv">
                        <div className="input__Almacen">
                            <b className="ml-4">Fecha: {MovDetalle[0].FechaHora ?<Moment format="D MMM YYYY">{MovDetalle[0].FechaHora}</Moment>:""}</b>  
                        </div>      
                    </div>
                    <div className="almacenDiv">
                        <div className="input__Almacen">
                            <b className="ml-4">Aprobado por: {MovDetalle[0].Supervisor? MovDetalle[0].Supervisor:""}</b>
                        </div>
                    </div>
                    <div className="almacenDiv">
                        <div className="input__Almacen">
                            <b className="ml-4">Tipo de movimiento: {MovDetalle[0].Tipo ? MovDetalle[0].Tipo:""}</b>
                        </div>
                    </div>

                    <div className="almacenDiv">
                        <div className="input__Almacen">
                            <b className="ml-4">Monto: {MovDetalle[0].Monto? MovDetalle[0].Monto:""}</b>
                        </div>
                    </div>

                    <div className="almacenDiv">
                        <div className="input__Almacen">
                            <b className="ml-4">Saldo: {MovDetalle[0].Saldo?MovDetalle[0].Saldo:""}</b>
                        </div>
                    </div>

                    <div className="almacenDiv">
                        <div className="input__Almacen">
                            <b className="ml-4">Observación: {MovDetalle[0].Observacion ? MovDetalle[0].Observacion:""}</b>
                        </div>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

export default MovimientosDetalle;