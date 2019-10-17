import React, { Component } from 'react';
import DetallePagoUI from './DetallePagoUI';

class DetallePago extends Component {
    constructor(props) {
        super(props);
       
      }
    render() {
        return (
            <div>
                <DetallePagoUI
                    IdTipoPago={this.props.IdTipoPago}
                    Monto={this.props.Monto}
                    Referencia={this.props.Referencia}
                    handleMontoPago={this.props.handleMontoPago}
                    handleReferenciaPago={this.props.handleReferenciaPago}
                />
            </div>
        );
    }
}

export default DetallePago;