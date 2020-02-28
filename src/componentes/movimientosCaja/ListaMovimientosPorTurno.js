import React from 'react';
//FormatoFecha
import Moment from 'react-moment';
import 'moment/locale/es';
//Modal detalle movimientos
import MovimientosDetalle from "./MovimientosDetalle.js";
//Modales
import Modal from "../../componentes/Modal.js";
//Css
import "../styles/ListaMovimientos.css"

class ListMovimientos extends React.Component{
    render(){
        return(
            <React.Fragment>
        <div id="tableProdPreventa" className="lista_productos">
          <div className="lista_productos__item">
                <table className="table table-hover">
                    <thead>
                        <tr>
                            <th >Día</th>
                            <th >Hora</th>
                            <th >Tipo</th>
                            <th >Monto</th>
                            <th hidden={!this.props.state.btnVerDetallesMov}>Detalles</th>
                        </tr>
                    </thead>
                    <tbody>
                    {
                    this.props.state.data.movCajas.map((obj)=>{
                        if(this.props.state.btnVerDetallesMov === false){
                            return(
                                <tr className="prodPreventaTr" key={obj.IdMovimientoCaja}>
                                    <td><Moment locale="es" format="DD-MMM-YYYY">{obj.FechaHora}</Moment></td>
                                    <td><Moment languaje="es-ES" format="h:mm:ss a">{obj.FechaHora}</Moment></td>
                                    <td>{obj.Tipo}</td>
                                    <td>{obj.Monto}</td>
                                </tr>)
                        } else {
                            return( 
                                <tr className="prodPreventaTr" key={obj.IdMovimientoCaja}>
                                    <td><Moment locale="es" format="DD-MMM-YYYY">{obj.FechaHora}</Moment></td>
                                    <td><Moment locale="es-ES" format="h:mm:ss a">{obj.FechaHora}</Moment></td>
                                    <td>{obj.Tipo}</td>
                                    <td>{obj.Monto}</td>
                                    <td>
                                        <button onClick={this.props.handleClickNuevo} name="IdMovimientos" value={obj.IdMovimientoCaja} className="btn btn-outline-primary fas fa-eye"></button>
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
        </div>
      </React.Fragment>
        )
    }
}

export default ListMovimientos;