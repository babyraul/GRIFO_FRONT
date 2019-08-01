import React from "react";
import "./styles/Productos.css";

class ProductosUI extends React.Component {
  listProducts = () => [
    this.props.data.map(producto => {
      return (
        <tr key={producto.id}>
          <td>{producto.codigo}</td>
          <td>{producto.nombre}</td>
          <td>{producto.unidad_de_medida}</td>
          <td>{producto.tipo_de_afectacion_IGV}</td>
          <td>{producto.tipo_de_existencia}</td>
        </tr>
      );
    })
  ];
  render() {
    return (
      <div className="container">
        <div className="row mb-3">
          <div className="col-6 ">
            <input className="form-control" type="text" placeholder="Escribe el nombre o código del producto" />
          </div>
          <div className="col-6">
            <button type="button" class="btn btn-primary">
              Buscar
            </button>
          </div>
        </div>
        <table className="table table-hover">
          <thead>
            <tr>
              <th scope="col">Código</th>
              <th scope="col">Nombre</th>
              <th scope="col">Unidad de Medida</th>
              <th scope="col">Tipo de Afectación IGV</th>
              <th scope="col">Tipo de Existencia</th>
            </tr>
          </thead>
          <tbody>{this.listProducts()}</tbody>
        </table>
      </div>
    );
  }
}

export default ProductosUI;
