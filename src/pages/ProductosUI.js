import React from "react";
import "./styles/Productos.css";
import LinkButton from "../componentes/LinkButton";
import NewProduct from "./NewProduct";
import Modal from "../componentes/Modal";
import "jspdf-autotable";
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from "match-sorter";
import ReactExport from "react-data-export";
import { BotonEditar, BotonCancelar } from "../componentes/Plantillas/Botones";

const ExcelFile = ReactExport.ExcelFile;
const ExcelSheet = ReactExport.ExcelFile.ExcelSheet;


function getDataExportExcel(dataSet) {
  return [
    {
      columns: [
        {
          title: "Código",
          width: { wpx: 80 }
        },
        {
          title: "Nombre",
          width: { wpx: 250 }
        },
        {
          title: "Precio Costo sin IGV",
          width: { wpx: 120 }
        },
        {
          title: "Precio Costo con IGV",
          width: { wpx: 120 }
        },
        {
          title: "Precio Menor sin IGV",
          width: { wpx: 120 }
        },
        {
          title: "Precio Menor con IGV",
          width: { wpx: 120 }
        },
        {
          title: "Precio Mayor sin IGV",
          width: { wpx: 120 }
        },
        {
          title: "Precio Mayor con IGV",
          width: { wpx: 120 }
        },
        {
          title: "Precio Mayor Cantidad",
          width: { wpx: 120 }
        },
        {
          title: "Moneda",
          width: { wpx: 80 }
        },
        {
          title: "Unidad de Medida",
          width: { wpx: 150 }
        },
        {
          title: "Afectación",
          width: { wpx: 300 }
        },
        {
          title: "Existencia",
          width: { wpx: 250 }
        },
        {
          title: "Stock Sunat",
          width: { wpx: 80 }
        },
        {
          title: "Stock",
          width: { wpx: 80 }
        }
      ],

      data: dataSet.map(row => {
        console.log(row.codigo)
        return [
          {
            value: row.codigo,
            style: {
              fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
            }
          },
          {
            value: row.nombre,
            style: {
              fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
            }
          },
          {
            value: row.PrecioCosto.toLocaleString("en", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            }),
            style: {
              fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
            }
          },
          {
            value: row.PrecioCostoConIgv.toLocaleString("en", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            }),
            style: {
              fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
            }
          },
          {
            value: row.Precio.toLocaleString("en", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            }),
            style: {
              fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
            }
          },
          {
            value: row.PrecioConIgv.toLocaleString("en", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            }),
            style: {
              fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
            }
          },
          {
            value: row.PrecioMayor.toLocaleString("en", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            }),
            style: {
              fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
            }
          },
          {
            value: row.PrecioMayorConIgv.toLocaleString("en", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            }),
            style: {
              fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
            }
          },
          {
            value: row.PrecioMayorCantidad,
            style: {
              fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
            }
          },
          {
            value: row.Abreviatura,
            style: {
              fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
            }
          },
          {
            value: row.unidad_de_medida,
            style: {
              fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
            }
          },
          {
            value: row.tipo_de_afectacion_IGV,
            style: {
              fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
            }
          },
          {
            value: row.tipo_de_existencia,
            style: {
              fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
            }
          },
          {
            value: row.StockDisponibleConComprobante,
            style: {
              fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
            }
          },
          {
            value: row.StockDisponibleSinComprobante,
            style: {
              fill: { patternType: "solid", fgColor: { rgb: "F6F8FA" } }
            }
          },
        ];
      })
    }
  ];
}

function ProductosUI(props) {
  const dataExport = getDataExportExcel(props.data);
  return (
    <div className="container">
      <div className="ProcesarBoton mt-1 mb-2">
        <BotonCancelar
          onClick={props.history.goBack}
          className="ml-4"
        />
        <div className="ProcesarBotones"> 
          <LinkButton to="/productos/new" className="boton__verdeClaro mr-2"
          title="Añadir Nuevo Producto">
          <i class="fas fa-plus"></i>
          </LinkButton>
          <button
            className="boton__Rojo mr-2"
            title="Descargar PDF"
            onClick={props.pdfViewer}
          >
            {<i className="fas fa-file-pdf"></i>}
          </button>
          <ExcelFile
            element={
              <button 
              className="boton__verdeOscuro"
              title="Descargar datos en EXCEL"
              >
                <i className="fas fa-file-excel"></i>
              </button>
            }
            filename="ReporteProductos"
          >
            <ExcelSheet
              dataSet={dataExport}
              name="Productos"
            >
         
            </ExcelSheet>
          </ExcelFile>
        </div>
          
      </div>
      {
        <ReactTable
          id="table-productos-to-xls"
          data={props.data}
          filterable
          defaultFilterMethod={(filter, row) =>
            String(row[filter.id]) === filter.value
          }
          columns={[
            {
              columns: [
                {
                  Header: "Opciones",
                  id: "id",
                  width: 130,
                  accessor: d => d.id,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["id"]
                    }),
                  Cell: f => {
                    return (
                      <div align="center">
                        <LinkButton
                          to={`/productos/edit/${f.value}`}
                          className="boton__outline-pequeno--y"
                          onClick={props.handleOnClickProducto(f.original.id)}
                        >
                          {<i className="fas fa-edit"></i>}
                        </LinkButton>
                        {/* <button
                          id={f.value}
                          value={f.original.id}
                          type="button"
                          className="btn btn-outline-primary pr-2"
                          onClick={props.handleOnClickProducto(f.original.id)}
                        >
                          {<i className="fas fa-edit"></i>}
                        </button> */}

                        <button
                          id={f.value}
                          value={f.original.id}
                          type="button"
                          className="boton__outline-pequeno--r ml-3"
                          onClick={props.handleOnDeleteProducto(f.original.id)}
                        >
                          {<i className="fas fa-trash-alt"></i>}
                        </button>
                      </div>
                    );
                  },

                  filterAll: true
                },
                {
                  Header: "Código",
                  id: "codigo",
                  width:90,
                  accessor: d => d.codigo,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, { keys: ["codigo"] }),
                  filterAll: true
                },
                {
                  Header: "Nombre",
                  id: "nombre",
                  width:350,
                  accessor: d => d.nombre,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, { keys: ["nombre"] }),
                  filterAll: true
                },
                {
                  Header: "P. Menor con IGV", //Con IGV
                  id: "PrecioConIgv",
                  width:150,
                  accessor: d => d.Simbolo + " " + d.PrecioConIgv.toLocaleString("en", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  }),
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["PrecioConIgv"]
                    }),
                  filterAll: true,
                  getProps: (state, rowInfo, column) => {
                    return {
                      style: {
                        textAlign: "right"                       
                      }
                    };
                  }
                },
                {
                  Header: "P. Mayor con IGV", //Con IGV
                  id: "PrecioMayorConIgv",
                  width:150,
                  accessor: d => d.Simbolo + " " + d.PrecioMayorConIgv.toLocaleString("en", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  }),
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["PrecioMayorConIgv"]
                    }),
                  filterAll: true,
                  getProps: (state, rowInfo, column) => {
                    return {
                      style: {
                        textAlign: "right"                       
                      }
                    };
                  }
                },
                {
                  Header: "Cant. para Mayor", 
                  id: "PrecioMayorCantidad",
                  width:90,
                  accessor: d => d.PrecioMayorCantidad.toLocaleString("en", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                  }),
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["PrecioMayorCantidad"]
                    }),
                  filterAll: true,
                  getProps: (state, rowInfo, column) => {
                    return {
                      style: {
                        textAlign: "right"                       
                      }
                    };
                  }
                },
                {
                  Header: "Moneda",
                  id: "Abreviatura",
                  width:80,
                  accessor: d => d.Abreviatura,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["Abreviatura"]
                    }),
                  filterAll: true
                },
                {
                  Header: "Unidad de Medida",
                  id: "unidad_de_medida",
                  accessor: d => d.unidad_de_medida,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["unidad_de_medida"]
                    }),
                  filterAll: true
                },
                {
                  Header: "Tipo de Afectación IGV",
                  id: "tipo_de_afectacion_IGV",
                  accessor: d => d.tipo_de_afectacion_IGV,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["tipo_de_afectacion_IGV"]
                    }),
                  filterAll: true
                },
                {
                  Header: "Stock Sunat",
                  id: "StockDisponibleConComprobante",
                  accessor: d => d.StockDisponibleConComprobante,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["StockDisponibleConComprobante"]
                    }),
                  filterAll: true
                },
                {
                  Header: "Stock",
                  id: "StockDisponibleSinComprobante",
                  width:70,
                  accessor: d => d.StockDisponibleSinComprobante,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["StockDisponibleSinComprobante"]
                    }),
                  filterAll: true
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
      }
      {/* <Modal
        isOpen={props.statusModal}
        onClose={props.onCloseModal}
        handleKeyUp={props.handleKeyUp}
      >
        <NewProduct
          IdProducto={props.IdProducto}
          history={props.history}
          handleOnCloseModal={props.handleOnCloseModal}
        />
      </Modal> */}
    </div>
  );
}

export default ProductosUI;
