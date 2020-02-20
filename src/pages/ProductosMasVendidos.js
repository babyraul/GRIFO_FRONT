import React, { Component } from 'react';
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from "match-sorter";
import jsPDF from "jspdf";
import ReactExport from "react-data-export";
import "react-moment";
import { BotonCancelar } from "../componentes/Plantillas/Botones";
const ExcelFile = ReactExport.ExcelFile;
const ExcelSheet = ReactExport.ExcelFile.ExcelSheet;

class ProductosMasVendidos extends Component {
    constructor(props) {
        super(props);
        this.state = {
          ProductosMasVendidos: null
        };
        this.getProductosMasVendidos = this.getProductosMasVendidos.bind(this);
        this.handleSavePDF = this.handleSavePDF.bind(this);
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

      handleSavePDF() {
        let doc = new jsPDF({
          format: "a4"
        });
    
        var pageHeight =
          doc.internal.pageSize.height || doc.internal.pageSize.getHeight();
        var pageWidth =
          doc.internal.pageSize.width || doc.internal.pageSize.getWidth();
        doc.setFontSize(14);
        doc.text("REPORTE DE PRODUCTOS MÁS VENDIDOS", 55, 10);
        doc.autoTable({
          body: this.state.ProductosMasVendidos,
          theme: "grid",
          columnStyles: {
            text: {
              columnWidth: "wrap",
              overflow: "linebreak",
              halign: "right",
              valign: "middle"
            },
            Codigo: {
              columnWidth: 25,
              halign: "right",
              valign: "middle",
              overflow: "linebreak"
            },
            Nombre: {
              columnWidth: 30,
              halign: "left",
              valign: "middle",
              overflow: "linebreak"
            },
            Descripcion: {
              columnWidth: 30,
              halign: "left",
              valign: "middle",
              overflow: "linebreak"
            },
            Cantidad: {
              columnWidth: 20,
              halign: "right"
            }
          },
          columns: [
            { header: "CÓDIGO", dataKey: "Codigo" },
            { header: "NOMBRE PRODUCTO", dataKey: "Nombre" },
            { header: "DESCRIPCION", dataKey: "Descripcion" },
            { header: "Cantidad", dataKey: "Cantidad" }
          ]
        });
        doc.setFontSize(10);
        doc.setFontType("italic");
        doc.text("Contatrib ERP", pageWidth - 7, pageHeight - 7, "right");
    
        doc.save("ProductosMasVendidos.pdf");
      }

      getDataProductosExportExcel(dataSet) {
        return [
          {
            columns: [
              {
                title: "Código",
                width: { wpx: 90 }
              },
              {
                title: "Producto",
                width: { wpx: 400 }
              },
              {
                title: "Descripción",
                width: { wpx: 300 }
              },
              {
                title: "Cantidad",
                width: { wpx: 100 }
              }
            ],
    
            data: dataSet.map(row => {
              return [
                {
                  value: row.Codigo,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                  value: row.Nombre,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                  value: row.Descripcion || "",
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                },
                {
                  value: row.Cantidad,
                  style: {
                    fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
                  }
                }
              ];
            })
          }
        ];
      }


    render() {
        let dataExcel = null;
        if (this.state.ProductosMasVendidos) {
          dataExcel = this.getDataProductosExportExcel(
            this.state.ProductosMasVendidos
          );
        }
    
        return (
          <>
            {this.state.ProductosMasVendidos ? (
              <div>
                <div className="container mt-5">
                  <div className="">
                    <BotonCancelar to="/dashboard" />
                  </div>
                  <div className="d-flex  justify-content-between align-items-center">
                    <h3 className="">
                      Productos más vendidos
                    </h3>
                    <div>
                      <button className="boton__Rojo" onClick={this.handleSavePDF}>
                        {<i className="fas fa-file-pdf"></i>}
                      </button>
                      <ExcelFile
                        element={
                          <button className="boton__verdeOscuro">
                            <i className="fas fa-file-excel"></i>
                          </button>
                        }
                        filename="ReporteProductosMasVendidos"
                      >
                        <ExcelSheet
                          dataSet={dataExcel}
                          name="Productos"
                        ></ExcelSheet>
                      </ExcelFile>
                    </div>
                  </div>
                  <ReactTable
                    id="table-productos-to-xls"
                    data={this.state.ProductosMasVendidos}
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
                            Header: "Producto",
                            id: "Nombre",
                            accessor: d => d.Nombre,
                            filterMethod: (filter, rows) =>
                              matchSorter(rows, filter.value, {
                                keys: ["Nombre"]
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
                            Header: "Cantidad",
                            id: "Cantidad",
                            accessor: d => d.Cantidad,
                            filterMethod: (filter, rows) =>
                              matchSorter(rows, filter.value, { keys: ["Cantidad"] }),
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
              </div>
            ) : (
              <div>Cargando Productos</div>
            )}
          </>
        );
      }
}

export default ProductosMasVendidos;