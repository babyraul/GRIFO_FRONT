import React from 'react';
//FormatoFecha
import Moment from 'react-moment';
//Modal detalle movimientos
import MovimientosDetalle from "./MovimientosDetalle.js";
//Modales
import Modal from "../../componentes/Modal.js";

class ListMovimientos extends React.Component{
    render(){
        return(
            <div className="col-4">
                <table className="table table-hover text-center">
                    <thead className="text-center bg-primary text-white">
                        <tr>
                            <th scope="col">Día</th>
                            <th scope="col">Hora</th>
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
                                    <td><Moment languaje="es-ES" format="MMM Do YY">{obj.FechaHora}</Moment></td>
                                    <td><Moment languaje="es-ES" format="h:mm:ss a">{obj.FechaHora}</Moment></td>
                                    <td>{obj.Tipo}</td>
                                    <td>{obj.Monto}</td>
                                    <td>{obj.Supervisor}</td> 
                                </tr>)
                        } else {
                            return(
                                <tr key={obj.IdMovimientoCaja}>
                                    <td><Moment languaje="es-ES" format="MMM Do YY">{obj.FechaHora}</Moment></td>
                                    <td><Moment languaje="es-ES" format="h:mm:ss a">{obj.FechaHora}</Moment></td>
                                    <td>{obj.Tipo}</td>
                                    <td>{obj.Monto}</td>
                                    <td>{obj.Supervisor}</td> 
                                    <td>
                                        <button onClick={this.props.handleClickNuevo} name="IdMovimientos" value={obj.IdMovimientoCaja} className="btn btn-outline-primary pr-2 fas fa-edit"></button>
                                        <Modal
                                            isOpen={this.props.state.modalIsOpen} onClose={this.props.handleCloseModal}
                                        >
                                            <MovimientosDetalle 
                                                state={this.props.state}
                                                />
                                            </Modal>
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