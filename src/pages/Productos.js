import React from "react";
import ProductosUI from "./ProductosUI";
import Header from "../componentes/Header";
import parent_icon_header from "../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../componentes/images/icons8-clipboard-52.png";
import PageError from "../componentes/PageError";
import PageLoading from "../componentes/PageLoading";
import swal from "sweetalert";
import jsPDF from "jspdf";

class Productos extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      data: [],
      // idempresa: 1, // Pendiente pasar parámetro de empresa
      isLoading: false,
      error: null,
      IdProducto: null,
      statusModal: false,
      respuestaDeleteProducto: null
    };
    this.handleOnClickProducto = this.handleOnClickProducto.bind(this);
    this.handleOnCloseModal = this.handleOnCloseModal.bind(this);
    this.handleKeyUp = this.handleKeyUp.bind(this);
    this.handleOnDeleteProducto = this.handleOnDeleteProducto.bind(this);
    this.handleSavePDF = this.handleSavePDF.bind(this);
  }

  componentDidMount() {
    this.getProductos();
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
    fetch("/api/productos")
      .then(response => response.json())
      .then(data => this.setState({ data: data.productos, isLoading: false }))
      .catch(error => this.setState({ error, isLoading: false }));
  }
  async deleteProducto(IdProducto) {
    await fetch(`/api/productos/delete/${IdProducto}`, {
      method: "POST",
      body: JSON.stringify({
        IdProducto: IdProducto
      }),
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      }
    })
      .then(data => {
        this.setState({ isLoading: false });
        return data;
      })
      .then(response => response.json())
      .then(responseData => {
        this.setState({ respuestaDeleteProducto: responseData.respuesta });
        if (this.state.respuestaDeleteProducto === true) {
          swal(
            "¡Borrado!",
            "¡El Producto ha sido borrado satisfactoriamente!",
            "success"
          );
        }
      })
      .catch(error => this.setState({ error, isLoading: false }));
    await this.getProductos();
  }

  handleOnDeleteProducto(IdProducto) {
    return async () => {
      const willDelete = await swal({
        title: "¿Está seguro?",
        text: "¿Desea borrar éste producto?",
        icon: "warning",
        buttons: true,
        dangerMode: true,
        closeOnClickOutside: false
      });

      if (willDelete) {
        await this.deleteProducto(IdProducto);
      }

      this.setState({
        IdProducto: IdProducto
      });
    };
  }

  handleSavePDF() {
    let doc = new jsPDF({
      orientation: "landscape"
    });
    var pageHeight =
      doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
    var pageWidth =
      doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
    doc.setFontSize(14);
    doc.text("REPORTE DE PRODUCTOS", 115, 10);
    doc.autoTable({
      body: this.state.data,
      columns:[
        {header: 'CÓDIGO', dataKey: 'codigo'},
        {header: 'NOMBRE', dataKey: 'nombre'},
        {header: 'PRECIO', dataKey: 'Precio'},
        {header: 'MONEDA', dataKey: 'Abreviatura'},
        {header: 'MEDIDA', dataKey: 'unidad_de_medida'},
        {header: 'AFECTACIÓN', dataKey: 'tipo_de_afectacion_IGV'},
        {header: 'EXISTENCIA', dataKey: 'tipo_de_existencia'}
      ]
    });
    doc.setFontSize(10);
    doc.setFontType("italic");
    doc.text("Contatrib ERP", pageWidth - 7, pageHeight - 7, "right");

    doc.save("reporte_productos.pdf");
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
      <div id="productosContainer">
        {/* <Header
          parent_icon={parent_icon_header}
          child_icon={child_icon_header}
          parent="Productos"
          child="Lista"
        /> */}
        <ProductosUI
          data={this.state.data}
          handleOnClickProducto={this.handleOnClickProducto}
          IdProducto={this.state.IdProducto}
          handleKeyUp={this.handleKeyUp}
          onCloseModal={this.handleOnCloseModal}
          statusModal={this.state.statusModal}
          history={this.props.history}
          handleOnDeleteProducto={this.handleOnDeleteProducto}
          handleOnCloseModal={this.handleOnCloseModal}
          pdfViewer={this.handleSavePDF}
        />
      </div>
    );
  }
}

export default Productos;
