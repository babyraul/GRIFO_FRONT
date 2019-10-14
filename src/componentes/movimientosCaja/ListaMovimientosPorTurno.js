import React from 'react';
//FormatoFecha
import Moment from 'react-moment';

class ListMovimientos extends React.Component{
    render(){
        return(
            <div className="col-4">
                Lista de Movimientos:
                <table className="table table-hover text-center">
                    <thead className="text-center bg-dark text-white">
                        <tr>
                            <th scope="col">Día - Hora</th>
                            <th scope="col">Tipo</th>
                            <th scope="col">Monto</th>
                            <th scope="col">Autorizó</th>
                            <th scope="col" hidden={!this.props.state.btnVerDetallesMov}>Detalles</th>
                        </tr>
                    </thead>
                    <tbody>
                    {
                    this.props.state.data.movCajas.map((obj)=>{
                        if(this.props.state.btnVerDetallesMov === false){
                            return(
                                <tr key={obj.IdMovimientoCaja}>
                                    <td><Moment format="MMM Do YY - h:mm:ss a">{obj.FechaHora}</Moment></td>
                                    <td>{obj.Tipo}</td>
                                    <td>{obj.Monto}</td>
                                    <td>{obj.Supervisor}</td> 
                                </tr>)
                        } else {
                            return(
                                <tr key={obj.IdMovimientoCaja}>
                                    <td><Moment format="MMM Do YY - h:mm:ss a">{obj.FechaHora}</Moment></td>
                                    <td>{obj.Tipo}</td>
                                    <td>{obj.Monto}</td>
                                    <td>{obj.Supervisor}</td> 
                                    <td>
                                        <button>Detalles</button>
                                    </td>
                                </tr>)
                        }
                    
                })
            }
            </tbody>
            </table>
            </div>
        )
    }
}

export default ListMovimientos;