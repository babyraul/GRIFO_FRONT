import React from "react";
import "./styles/Productos.css";

class ProductosUI extends React.Component {
  listProducts = () => [
    this.props.productos.map(producto => {
        return (
          <tr key={producto.id}>
            <td>{producto.numero}</td>
            <td>{producto.codigo}</td>
            <td>{producto.codigo_de_barras}</td>
            <td>{producto.unidad_de_medida}</td>
            <td>{producto.nombre}</td>
            <td>{producto.descripcion}</td>
            <td>{producto.tipo_de_afectacion_IGV}</td>
            <td>{producto.tipo_de_existencia}</td>
          </tr>
        );
      })
  ];
  render() {
    return (
      <table class="table table-hover">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Código</th>
            <th scope="col">Código de Barras</th>
            <th scope="col">Unidad de Medida</th>
            <th scope="col">Nombre</th>
            <th scope="col">Descripcion</th>
            <th scope="col">Tipo de Afectación IGV</th>
            <th scope="col">Tipo de Existencia</th>
          </tr>
        </thead>
        <tbody>
          {this.listProducts()}
        </tbody>
      </table>
    );
  }
}

export default ProductosUI;
