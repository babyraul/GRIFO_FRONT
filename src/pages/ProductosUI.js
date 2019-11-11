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

const ExcelFile = ReactExport.ExcelFile;
const ExcelSheet = ReactExport.ExcelFile.ExcelSheet;


function getDataExportExcel(dataSet) {
  return [
    {
      columns: [
        {
          title: "Código",
          width: { wpx: 80 }
        }
      ],

      data: dataSet.map(row => {
        console.log(row.codigo)
        return [
          {
            value: row.codigo,
            style: {
              fill: { patternType: "solid", fgColor: { rgb: "FFCCEEFF" } }
            }
          }
        ];
      })
    }
  ];
}

function ProductosUI(props) {
  const newLocal = getDataExportExcel(props.data);
  console.log(newLocal)
  console.log(multiDataSet)
  return (
    <div className="container">
      <div className="row mb-3" align="right">
        <div className="col-12">
          <LinkButton to="/productos/new" className="btn btn-outline-primary">
            <i className="fa fa-plus-square"></i>
          </LinkButton>
          <button
            className="btn btn-outline-danger ml-1 mr-1"
            onClick={props.pdfViewer}
          >
            {<i className="fas fa-file-pdf"></i>}
          </button>
          <ExcelFile
            element={
              <button 
              className="btn btn-outline-success"
              
              >
                <i className="fas fa-file-excel"></i>
              </button>
            }
            filename="ReporteProductos"
          >
            <ExcelSheet
              dataSet={newLocal}
              name="Productos"
            >
              {/* <ExcelColumn label="Código" value="codigo" style={`fill: {patternType: "solid", fgColor: {rgb: "FFCCEEFF"}}`}/>
              <ExcelColumn label="Nombre" value="nombre" />
              <ExcelColumn label="Precio" value="Precio" />
              <ExcelColumn label="Moneda" value="Abreviatura" />
              <ExcelColumn label="Unidad de Medida" value="unidad_de_medida" />
              <ExcelColumn label="Afectación" value="tipo_de_afectacion_IGV" />
              <ExcelColumn label="Existencia" value="tipo_de_existencia" /> */}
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
                  Header: "Código",
                  id: "codigo",
                  accessor: d => d.codigo,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, { keys: ["codigo"] }),
                  filterAll: true
                },
                {
                  Header: "Nombre",
                  id: "nombre",
                  accessor: d => d.nombre,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, { keys: ["nombre"] }),
                  filterAll: true
                },
                {
                  Header: "Precio",
                  id: "Precio",
                  accessor: d => d.Precio,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["Precio"]
                    }),
                  filterAll: true
                },
                {
                  Header: "Moneda",
                  id: "Abreviatura",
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
                  Header: "Opciones",
                  id: "id",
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
                          className="btn btn-outline-primary pr-2"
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
                          className="btn btn-outline-danger ml-3"
                          onClick={props.handleOnDeleteProducto(f.original.id)}
                        >
                          {<i className="fas fa-trash-alt"></i>}
                        </button>
                      </div>
                    );
                  },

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
