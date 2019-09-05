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
      error: null,
      IdProducto: null,
      statusModal: false,
    };
    this.handleOnClickProducto = this.handleOnClickProducto.bind(this);
    this.handleOnCloseModal = this.handleOnCloseModal.bind(this);
    this.handleKeyUp = this.handleKeyUp.bind(this);
  }

  componentDidMount() {
    this.getProductos()
    this.setState({ isLoading: true });
  }

  handleOnCloseModal() {
    this.setState({
      statusModal: false
    });
  }

  handleKeyUp(event) {
    if (event.key === "Escape") {
      this.setState({
        statusModal: false
      });
    }
  }

  handleOnClickProducto(IdProducto) {
    return () => {
      this.setState({
        statusModal: true,
        IdProducto: IdProducto
      });
    };
  }
  getProductos() {
 
    fetch(`/api/productos/${this.state.idempresa}`)
      .then(response => response.json())
      .then(data => this.setState({ data: data.productos, isLoading: false }))
      .catch(error => this.setState({ error, isLoading: false }));
  }

  render() {
    const { isLoading, error } = this.state;
    if (isLoading) {
      return <PageLoading />;
    }
    if (error) {
      return <PageError error={this.state.error} />;
    }
    return (
      <div>
        <Header 
        parent_icon={parent_icon_header} 
        child_icon={child_icon_header} 
        parent="Productos" 
        child="Lista" />
        <ProductosUI 
        data={this.state.data} 
        handleOnClickProducto={this.handleOnClickProducto}
        IdProducto={this.state.IdProducto}
        handleKeyUp={this.handleKeyUp}
        onCloseModal={this.handleOnCloseModal}
        statusModal={this.state.statusModal}
        history={this.props.history}
        />
      </div>
    );
  }
}

export default Productos;
