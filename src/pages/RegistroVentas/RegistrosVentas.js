import React, { Component } from 'react';
import RegistrosVentasUI from './RegistrosVentasUI';

class RegistrosVentas extends Component {
    constructor(props){
        super(props);
        this.state = {
          ventas:[]
        };        
     this.getVentas = this.getVentas.bind(this); 
    }
componentDidMount(){
    this.getVentas()
}


    async getVentas() {
        await fetch("/api/ventas/lista")
          .then(response => response.json())
          .then(ventas =>
            this.setState({ ventas: ventas.respuesta, isLoading: false })
          )
          .catch(error => this.setState({ error, isLoading: false }));
      }

    render() {
        return (
            <div>
                <RegistrosVentasUI
                  {...this.state}
                  />
            </div>
        );
    }
}

export default RegistrosVentas;