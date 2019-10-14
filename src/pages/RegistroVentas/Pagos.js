import React, { Component } from 'react';
import PagosUI from './PagosUI';

class Pagos extends Component {
    constructor(props) {
        super(props);
        this.state = {
          preventa: {},
          detallePreventa: [],
          IdPreventa: this.props.match.params.IdPreventa
        };

        // this.handleProcesaPreventa = this.handleProcesaPreventa.bind(this);
        // this.handleOnDeletePreventa = this.handleOnDeletePreventa.bind(this);
        
      }

      componentDidMount(){
          const IdPreventa = this.state.IdPreventa;
          this.getPreventa(IdPreventa);
          this.getDetallePreventa(IdPreventa);
      }

      getPreventa(IdPreventa){
        fetch(`/api/gestionPreventas/preventa/${IdPreventa}`)
        .then(response => response.json())
        .then(preventa =>
          this.setState({
            preventa: preventa.respuesta[0],
            isLoading: false
          })
        )
        .catch(error => this.setState({ error, isLoading: false }));
      };

      getDetallePreventa(IdPreventa){
        
        fetch(`/api/gestionPreventas/detallepreventa/${IdPreventa}`)
        .then(response => response.json())
        .then(detallePreventa =>
          this.setState({
            detallePreventa: detallePreventa.respuesta,
            isLoading: false
          })
        )
        .catch(error => this.setState({ error, isLoading: false }));
      };

    render() {
        return (
            <div>
                <PagosUI
                {...this.state}
                />
            </div>
        );
    }
}

export default Pagos;