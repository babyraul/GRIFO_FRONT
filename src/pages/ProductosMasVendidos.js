import React, { Component } from 'react';

class ProductosMasVendidos extends Component {
    constructor(props) {
        super(props);
        this.state = {
          ProductosMasVendidos: null
        };
        this.getProductosMasVendidos = this.getProductosMasVendidos.bind(this);
      }
    
      componentDidMount() {
        this.setState({ isLoading: true });
        this.getProductosMasVendidos("2020-01-01", "2020-02-19");
      }

      async getProductosMasVendidos(Inicio, Fin) {
        try {
          const response = await fetch(`/api/dashboard/get/productosmasvendidos/${Inicio}/${Fin}`);
          const ProductosMasVendidos = await response.json();
          this.setState({
            ProductosMasVendidos: ProductosMasVendidos.respuesta,
            isLoading: false
          });
          return ProductosMasVendidos;
        } catch (error) {
          this.setState({ error, isLoading: false });
        }
      }

    render() {
        return (
            <div>
                Productos Mas Vendidos
            </div>
        );
    }
}

export default ProductosMasVendidos;