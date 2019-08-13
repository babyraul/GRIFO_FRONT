import React from "react";
import ProductosUI from "./ProductosUI";
import Header from "../componentes/Header";
import parent_icon_header from "../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../componentes/images/icons8-clipboard-52.png";
import PageError from "../componentes/PageError";
import PageLoading from "../componentes/PageLoading";

class Productos extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      data: [],
      idempresa:1,    // Pendiente pasar parámetro de empresa
      isLoading: false,
      error: null
    };
  }

  componentDidMount() {
    this.getProductos()
    this.setState({ isLoading: true });
  }

  getProductos() {
 
    fetch(`/api/productos/${this.state.idempresa}`)
      .then(response => response.json())
      .then(data => this.setState({ data: data.productos, isLoading: false }))
      .catch(error => this.setState({ error, isLoading: false }));
  }

  render() {
    const { isLoading, error } = this.setState;
    if (isLoading) {
      return <PageLoading />;
    }
    if (error) {
      return <PageError error={this.statement.error} />;
    }
    return (
      <div>
        <Header 
        parent_icon={parent_icon_header} 
        child_icon={child_icon_header} 
        parent="Productos" 
        child="Lista" />
        <ProductosUI data={this.state.data} />
      </div>
    );
  }
}

export default Productos;
