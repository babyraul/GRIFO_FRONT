import React, { Component } from "react";
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from "match-sorter";

class DetalleProductosAgotarStock extends Component {
  constructor(props) {
    super(props);
    this.state = {
      ProductosAgotarStock: null
    };

    this.getProductosAgotarStock = this.getProductosAgotarStock.bind(this);
  }

  componentDidMount() {
    this.setState({ isLoading: true });
    this.getProductosAgotarStock();
    this.setState({ isLoading: true });
  }

  async getProductosAgotarStock() {
    try {
      const response = await fetch(`/api/dashboard/get/productosagotarstock`);
      const ProductosAgotarStock = await response.json();
      this.setState({
        ProductosAgotarStock: ProductosAgotarStock.respuesta,
        isLoading: false
      });
      return ProductosAgotarStock;
    } catch (error) {
      this.setState({ error, isLoading: false });
    }
  }

  render() {
    return (
      <>
        {this.state.ProductosAgotarStock ? (
          <div className="container mt-5">
             <h3 className="mt-5 mb-3">Detalle de Productos próximos a agotar Stock</h3> 
            <ReactTable
              id="table-productos-to-xls"
              data={this.state.ProductosAgotarStock}
              filterable
              defaultFilterMethod={(filter, row) =>
                String(row[filter.id]) === filter.value
              }
              columns={[
                {
                  columns: [
                    {
                      Header: "Código",
                      id: "Codigo",
                      accessor: d => d.Codigo,
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, { keys: ["Codigo"] }),
                      filterAll: true
                    },
                    {
                      Header: "Sucursal",
                      id: "NombreSucursal",
                      accessor: d => d.NombreSucursal,
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, {
                          keys: ["NombreSucursal"]
                        }),
                      filterAll: true
                    },
                    {
                      Header: "Almacen",
                      id: "NombreAlmacen",
                      accessor: d => d.NombreAlmacen,
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, {
                          keys: ["NombreAlmacen"]
                        }),
                      filterAll: true
                    },
                    {
                      Header: "Producto",
                      id: "NombreProducto",
                      accessor: d => d.NombreProducto,
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, {
                          keys: ["NombreProducto"]
                        }),
                      filterAll: true
                    },
                    {
                      Header: "Descripcion",
                      id: "Descripcion",
                      accessor: d => d.Descripcion,
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, {
                          keys: ["Descripcion"]
                        }),
                      filterAll: true
                    },
                    {
                      Header: "Stock",
                      id: "Stock",
                      accessor: d => d.Stock,
                      filterMethod: (filter, rows) =>
                        matchSorter(rows, filter.value, { keys: ["Stock"] }),
                      filterAll: true,
                      getProps: (state, rowInfo, column) => {
                        return {
                          style: {
                            textAlign: "right"
                          }
                        };
                      }
                    }
                  ]
                }
              ]}
              defaultPageSize={10}
              className="-striped -highlight"
              previousText="Anterior"
              nextText="Siguiente"
              noDataText="No se encontraron registros"
              loadingText="Cargando..."
              ofText="de"
              rowsText="filas"
              pageText="Página"
              pageSizeOptions={[10, 20, 25, 50, 100]}
            />
          </div>
        ) : (
          <div>Error en la carga de Productos</div>
        )}
      </>
    );
  }
}

export default DetalleProductosAgotarStock;
