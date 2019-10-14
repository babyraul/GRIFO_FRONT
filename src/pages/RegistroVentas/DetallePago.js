import React, { Component } from 'react';
import DetallePagoUI from './DetallePagoUI';

class DetallePago extends Component {
    constructor(props) {
        super(props);
        this.state = {
            IdTipoPago:null,
            Monto:null,
            Referencia:null
        };
      }
      componentDidMount(){
          this.setState({
            IdTipoPago:this.props.IdTipoPago,
            Monto:this.props.Monto,
            Referencia:this.props.Referencia
          });
      }
    render() {
        return (
            <div>
                <DetallePagoUI
                    IdTipoPago={this.state.IdTipoPago}
                    Monto={this.state.Monto}
                    Referencia={this.state.Referencia}
                />
            </div>
        );
    }
}

export default DetallePago;