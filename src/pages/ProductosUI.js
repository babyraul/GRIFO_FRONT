import React from "react";
import "./styles/Productos.css";
import { Link } from "react-router-dom";
import LinkButton from "../componentes/LinkButton";
import NewProduct from "./NewProduct";
import Modal from "../componentes/Modal";
import ReactHTMLTableToExcel from "react-html-table-to-excel";
import "jspdf-autotable";
import "../componentes/styles/@fortawesome/fontawesome-free/css/all.css"

function listProducts(data, onClick, onDelete) {
  return data.map(producto => {
    return (
      <tr key={producto.id}>
        <td>{producto.codigo}</td>
        <td>{producto.nombre}</td>
        <td>{producto.unidad_de_medida}</td>
        <td>{producto.tipo_de_afectacion_IGV}</td>
        <td>{producto.tipo_de_existencia}</td>
        <td>
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={onClick(producto.id)}
          >
            {<i class="fas fa-edit"></i>}
          </button>
          <button
            type="button"
            className="btn btn-outline-danger ml-3"
            onClick={onDelete(producto.id)}
          >
            {<i class="fas fa-trash-alt"></i>}
          </button>
        </td>
      </tr>
    );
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
  const data = props.data;
  const { query, setQuery, filteredData } = useSearchProducts(data);

  if (filteredData.length === 0) {
    return (
      <div className="container">
        <div className="row mb-3">
          <div className="col-6 ">
            <input
              className="form-control"
              type="text"
              ref={input => input && input.focus()}
              placeholder="Escribe el nombre o código del producto"
              value={query}
              onChange={e => {
                setQuery(e.target.value.toUpperCase());
              }}
            />
          </div>
          <div className="col-6">
            <LinkButton to="/productos/new" className="btn btn-outline-primary">
            <i class="fa fa-plus-square"></i>
            </LinkButton>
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
          <tbody>{listProducts(filteredData)}</tbody>
        </table>
        <div className="alert alert-danger">¡No se encontraron productos!</div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="row mb-3">
        <div className="col-6 ">
          <input
            className="form-control"
            type="text"
            placeholder="Escribe el nombre o código del producto"
            value={query}
            ref={input => input && input.focus()}
            onChange={e => {
              setQuery(e.target.value.toUpperCase());
            }}
          />
        </div>
        <div className="col-4">
          <LinkButton to="/productos/new" className="btn btn-outline-primary">
            <i className="fa fa-plus-square"></i>
          </LinkButton>
        </div>
        <div className="col-2" align="right">
          <ReactHTMLTableToExcel
            id="test-table-xls-button"
            className="btn btn-outline-success"
            table="table-productos-to-xls"
            filename="ReporteProductos"
            sheet="Reporte de Productos"
            buttonText={<i class="fas fa-file-excel"></i>}
          />

          <button
            className="btn btn-outline-danger ml-1"
            onClick={props.pdfViewer}
          >
            {<i class="fas fa-file-pdf"></i>}
          </button>
        </div>
      </div>

      <table id="table-productos-to-xls" className="table table-hover">
        <thead>
          <tr>
            <th scope="col">Código</th>
            <th scope="col">Nombre</th>
            <th scope="col">Unidad de Medida</th>
            <th scope="col">Tipo de Afectación IGV</th>
            <th scope="col">Tipo de Existencia</th>
            <th scope="col"></th>
          </tr>
        </thead>
        <tbody>
          {listProducts(
            filteredData,
            props.handleOnClickProducto,
            props.handleOnDeleteProducto
          )}
        </tbody>
      </table>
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
