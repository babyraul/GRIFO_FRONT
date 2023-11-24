import React, { useState, useEffect } from "react";
import moment from "moment";
import { Registrar } from "./Registrar";
import GestionarPedido from "./GestionarPedido";
import ReactTable from "react-table";

const CALENDAR_STYLE = {
  border: "0.5px solid #acacac",
  borderRadius: "25px",
  outline: "none",
  flexBasis: "50%",
  alignSelf: "center",
};

export default function () {
  const [desde, setDesde] = useState(moment(new Date()).format("YYYY-MM-DD"));
  const [hasta, setHasta] = useState(moment(new Date()).format("YYYY-MM-DD"));
  const [pedidos, setPedidos] = useState([]);
  const [currentPedidoId, setCurrentPedidoId] = useState(undefined);

  return (
    <div className="ventas-fpay-section">
      <div className="justify-content-center contenedor-fecha-fpay caja-fondo-blanco-m-2 mt-3">
        <span className="align-self-center letra-fecha-fpay">Desde: </span>
        <input
          type="date"
          onChange={(e) => setDesde(e.target.value)}
          value={desde}
          className="input__linea mr-1 pl-2 mt-3 mb-3 linea-fecha-fpay"
          style={CALENDAR_STYLE}
        />
        <span className="align-self-center letra-fecha-fpay">Hasta: </span>
        <input
          type="date"
          onChange={(e) => setHasta(e.target.value)}
          defaultValue={hasta}
          className="input__linea mr-1 pl-2 mt-3 mb-3 linea-fecha-fpay"
          style={CALENDAR_STYLE}
        />
      </div>
      <div className="container mt-5">
        <div className="caja-fondo-blanco-m-2">
          <h4 className="sucursal-text-color pad-15-fpay">Selecciona la Sucursal</h4>
        </div>
        <div className="d-flex justify-content-end seccion-btn-generar">
          <Registrar onPedidoRegistered={(e) => setCurrentPedidoId(e)} />
        </div>
        <div className="mt-3">
          <ReactTable
            data={pedidos}
            filterable
            defaultFilterMethod={(filter, row) =>
              String(row[filter.id]) === filter.value
            }
            columns={[
              {
                columns: [
                  {
                    Header: "Acción",
                    filterable: false,
                    headerClassName: "",
                    width: 80,
                  },
                  {
                    Header: "Nombre/Descripcion",
                    id: "Nombre",
                    // accessor: "Nombre",
                    headerClassName: "",
                    width: 300,
                    filterAll: true,
                  },
                  {
                    Header: "Sucursal",
                    id: "NombreSucursal",
                    headerClassName: "",
                    width: 300,
                    filterAll: true,
                  },
                  {
                    Header: "Clase",
                    id: "Clase",
                    headerClassName: "",
                    width: 60,
                    filterAll: true,
                  },
                  {
                    Header: "Dirección",
                    id: "Direccion",
                    headerClassName: "",
                    width: 300,
                    filterAll: true,
                  },
                  {
                    Header: "Principal",
                    id: "EsPrincipal",
                    headerClassName: "",
                    filterAll: true,
                  },
                ],
              },
            ]}
            defaultPageSize={5}
            //pageSize={10}
            className="-striped -highlight"
            // Text de paginación
            previousText="Anterior"
            nextText="Siguiente"
            loadingText="Cargando..."
            noDataText="No se encontraron registros"
            pageText="Página"
            ofText="de"
            rowsText="filas"
            pageSizeOptions={[5, 10, 20, 25, 50, 100]}
          />
        </div>
        { !!currentPedidoId && <GestionarPedido pedidoId={currentPedidoId}/>}
      </div>
    </div>
  );
}
