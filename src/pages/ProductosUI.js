import React from "react";
import "./styles/Productos.css";
import LinkButton from "../componentes/LinkButton";
import NewProduct from "./NewProduct";
import Modal from "../componentes/Modal";
import "jspdf-autotable";
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from "match-sorter";
import ReactExport from "react-export-excel";

const ExcelFile = ReactExport.ExcelFile;
const ExcelSheet = ReactExport.ExcelFile.ExcelSheet;
const ExcelColumn = ReactExport.ExcelFile.ExcelColumn;

function listProducts(data) {
  return data.map(producto => {
    return {
      product: [
        {
          codigo: producto.codigo,
          nombre: producto.nombre,
          unidad_de_medida: producto.unidad_de_medida,
          tipo_de_afectacion_IGV: producto.tipo_de_afectacion_IGV,
          tipo_de_existencia: producto.tipo_de_existencia
        }
      ]
    };
  });
}

function useSearchProducts(data) {
  const [query, setQuery] = React.useState("");
  const [filteredData, setFilteredData] = React.useState(data);

  React.useMemo(() => {
    const resultado = data.filter(producto => {
      return `${producto.nombre} ${producto.codigo}`.includes(query);
    });
    setFilteredData(resultado);
  }, [data, query]);

  return { query, setQuery, filteredData };
}

function ProductosUI(props) {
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
              <button className="btn btn-outline-success">
                <i className="fas fa-file-excel"></i>
              </button>
            }
            filename="ReporteProductos"
          >
            <ExcelSheet data={props.data} name="Productos">
              <ExcelColumn label="Código" value="codigo" />
              <ExcelColumn label="Nombre" value="nombre" />
              <ExcelColumn label="Precio" value="Precio" />
              <ExcelColumn label="Moneda" value="Abreviatura" />
              <ExcelColumn label="Unidad de Medida" value="unidad_de_medida" />
              <ExcelColumn label="Afectación" value="tipo_de_afectacion_IGV" />
              <ExcelColumn label="Existencia" value="tipo_de_existencia" />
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
                  Cell: (f) => {
                    return (
                      <div align="center">
                        <button
                          id={f.value}
                          value={f.original.id}
                          type="button"
                          className="btn btn-outline-primary"
                          onClick={props.handleOnClickProducto(f.original.id)}
                        >
                          {<i className="fas fa-edit"></i>}
                        </button>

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
      <Modal
        isOpen={props.statusModal}
        onClose={props.onCloseModal}
        handleKeyUp={props.handleKeyUp}
      >
        <NewProduct
          IdProducto={props.IdProducto}
          history={props.history}
          handleOnCloseModal={props.handleOnCloseModal}
        />
      </Modal>
    </div>
  );
}

export default ProductosUI;
