import React from "react";
import "./styles/Productos.css";
import { Link } from "react-router-dom";
import NewProduct from "./NewProduct";
import Modal from "../componentes/Modal";
import ReactHTMLTableToExcel from "react-html-table-to-excel";
import excel_icon from "../componentes/images/excel.png";
import pdf_icon from "../componentes/images/pdf.png";
import ver_icon from "../componentes/images/ver.png";
import delete_icon from "../componentes/images/delete.png";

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
            {<img src={ver_icon} width="25px" height="25px" />}
          </button>
          <button
            type="button"
            className="btn btn-outline-danger ml-3"
            onClick={onDelete(producto.id)}
          >
            {<img src={delete_icon} width="25px" height="25px" />}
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
            <Link to="/productos/new" className="btn btn-primary">
              Nuevo Producto
            </Link>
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
          <Link to="/productos/new" className="btn btn-primary">
            <i className="fa fa-plus-square"></i>
          </Link>
        </div>
        <div className="col-2" align="right">
          <ReactHTMLTableToExcel
            id="test-table-xls-button"
            className="btn btn-outline-success"
            table="table-productos-to-xls"
            filename="ReporteProductos"
            sheet="Reporte de Productos"
            buttonText={<img src={excel_icon} />}
          />

          <button
            className="btn btn-outline-danger ml-1"
            onClick={props.pdfViewer}
          >
            {<img src={pdf_icon} />}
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
