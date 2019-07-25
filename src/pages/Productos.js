import React from "react";
import ProductosUI from "./ProductosUI";

class Productos extends React.Component {
  state = {
    productos: [
      {
        numero: "1",
        codigo: "P000001",
        id: "1",
        codigo_de_barras: "7755684512129",
        unidad_de_medida: "Unidad",
        nombre: "Head and Shoulders",
        descripcion: "Shampoo anticaspa, 400 ml",
        tipo_de_afectacion_IGV: "Gravado",
        tipo_de_existencia: "Mercadería"
      }
    ]
  };

  render() {
    return (
      <div>
        <ProductosUI productos = {this.state.productos} />
      </div>
    );
  }
}

export default Productos;
