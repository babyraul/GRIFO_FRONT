import React from "react";

class ListaProductos extends React.Component {
  render() {
    return (
      <React.Fragment>
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Precio</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {this.props.listaProductos.map(producto => {
              return (
                /* ***SI EL STOCK DISPONIBLE ES MAYOR AL STOCK MINIMO,*****
                 * ******LA CELDA SE MUESTRA BLANCA EN EL NOMBRE **********
                 * *****************Y GRIS EN EL STOCK****************    */
                (this.props.StockDisponible(producto) > producto.StockMinimo) ? 
                    (
                        <tr key="{producto.IdStock}">
                            <td onClick={() => this.props.AddProductoInList(producto)} style={{ fontSize: "14px" }}>
                                {producto.NombreProducto} {producto.NombrePresentacion}
                            </td>
                            <td onClick={() => this.props.AddProductoInList(producto)} bgcolor="#2E60FA">
                                <div style={{ color: "white", textAlign: "end" }}>
                                  <label className="mr-1">{producto.Simbolo}</label>
                                  {producto.Precio
                                    .toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})
                                  }
                                </div>
                            </td>
                            <td onClick={() => this.props.AddProductoInList(producto)} bgcolor="#BBBBBB">
                                <div style={{ textAlign: "end" }}>
                                    {this.props.StockDisponible(producto)
                                        .toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})
                                    }
                                </div>
                            </td>
                        </tr>
                    ) : 
                  /* ******SI ES MENOR, LAS CELDAS SE MUESTRAN ROJIZAS ******* */
                    (
                        <tr key="{producto.IdStock}">
                            <td onClick={() => this.props.AddProductoInList(producto)} style={{ fontSize: "14px" }} bgcolor="#FFCCCC">
                                {producto.NombreProducto} {producto.NombrePresentacion}
                            </td>
                            <td onClick={() => this.props.AddProductoInList(producto)} bgcolor="#2E60FA">
                                <div style={{ color: "white", textAlign: "end" }}>
                                  <label className="mr-1">{producto.Simbolo}</label>
                                  {producto.Precio
                                    .toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})
                                  }
                                </div>
                            </td>
                            <td onClick={() => this.props.AddProductoInList(producto)} bgcolor="#FFCCCC">
                                <div style={{ textAlign: "end" }}>
                                    {this.props.StockDisponible(producto)
                                        .toLocaleString("en-GB", {minimumFractionDigits: 2,maximumFractionDigits: 2})
                                    }
                                </div>
                            </td>
                        </tr>
                    )
              );
            })}
          </tbody>
        </table>
      </React.Fragment>
    );
  }
}

export default ListaProductos;
