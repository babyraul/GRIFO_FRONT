import React from "react";
import ProductosUI from "./ProductosUI";
import Header from "../componentes/Header";
import parent_icon_header from "../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../componentes/images/icons8-clipboard-52.png";

class Productos extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      data: [],
      isLoading: false,
      error: null
    };
  }

  componentDidMount() {
    this.getProductos();
  }

  getProductos() {
    fetch("/api/productos/1")
      .then(response => response.json())
      .then(data => {
        this.setState({ data: data.productos });
        console.log(this.state.data);
      });
  }

  render() {
    const { isLoading, error } = this.setState;
    if (isLoading) {
      return <p>Loading...</p>;
    }
    if (error) {
      return <p>{error.message}</p>;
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
