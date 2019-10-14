import React from 'react';
//FormatoFecha
import Moment from 'react-moment';

class MovimientosDetalle extends React.Component{
    render(){
        const MovDetalle = this.props.state.data.movCajas.filter((obj) => {
            return obj.IdMovimientoCaja == this.props.state.IdMovimientos
        })
        return(
            <div className="container">
                <div className="row justify-content-md-center">
                    <div className="col col-lg-12"  >
                        <div className="card cardEmpresas bg-light ">
                            <div className=" bg-dark text-white text-center card-header">Detalles del Movimiento: </div>
                            <div className="card-body">
                                <div className="row form-group col-12">
                                    <div className="col-3">
                                         {console.log("Turno - ",MovDetalle)}
                                    </div>
                                    <div>
                                        
                                    </div>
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