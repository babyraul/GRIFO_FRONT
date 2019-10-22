import React from "react";
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from "match-sorter";

const RegistrosVentasUI = (props) => {
  return (
    <>
      <div className="container">        
        <ReactTable
          id="ventas"
          data={props.ventas}
          filterable
          defaultFilterMethod={(filter, row) =>
            String(row[filter.id]) === filter.value
          }
          columns={[
            {
              columns: [
                {
                    Header: "Fecha",
                    id: "fecha",
                    accessor: d => d.FechaEmision,
                    filterMethod: (filter, rows) =>
                      matchSorter(rows, filter.value, { keys: ["FechaEmision"] }),
                    filterAll: true
                  },
                {
                  Header: "Sucursal",
                  id: "Sucursal",
                  accessor: d => d.Sucursal,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, { keys: ["Sucursal"] }),
                  filterAll: true
                },
                
                {
                  Header: "Estado",
                  id: "Estado",
                  accessor: d => d.Estado,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["Estado"]
                    }),
                  filterAll: true
                },
                {
                  Header: "Tipo Comprobante",
                  id: "TipoComprobante",
                  accessor: d => d.TipoComprobante,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["TipoComprobante"]
                    }),
                  filterAll: true
                },
                {
                  Header: "Serie",
                  id: "Serie",
                  accessor: d => d.Serie,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["Serie"]
                    }),
                  filterAll: true
                },
                {
                  Header: "Numero Comprobante",
                  id: "NumeroComprobante",
                  accessor: d => d.NumeroComprobante,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["NumeroComprobante"]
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
                  Header: "Gravadas",
                  id: "Gravadas",
                  accessor: d => d.Gravadas,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["Gravadas"]
                    }),
                  filterAll: true
                },
                {
                  Header: "Exoneradas",
                  id: "Exoneradas",
                  accessor: d => d.Exoneradas,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["Exoneradas"]
                    }),
                  filterAll: true
                },
                {
                  Header: "Inafectas",
                  id: "Inafectas",
                  accessor: d => d.Inafectas,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["Inafectas"]
                    }),
                  filterAll: true
                },
                {
                  Header: "IGV",
                  id: "IGV",
                  accessor: d => d.IGV,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["IGV"]
                    }),
                  filterAll: true
                },
                {
                  Header: "ICBPER",
                  id: "ICBPER",
                  accessor: d => d.ICBPER,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["ICBPER"]
                    }),
                  filterAll: true
                },
                {
                  Header: "Total",
                  id: "Total",
                  accessor: d => d.Total,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["Total"]
                    }),
                  filterAll: true
                },
                {
                  Header: "Descuento",
                  id: "DescuentoTotal",
                  accessor: d => d.DescuentoTotal,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["DescuentoTotal"]
                    }),
                  filterAll: true
                },
                {
                  Header: "Opciones",
                  id: "IdRegistroVenta",
                  accessor: d => d.IdRegistroVenta,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["IdRegistroVenta"]
                    }),
                  Cell: f => {
                    return (
                      <div align="center">
                        <button
                          className="btn btn-outline-primary"
                        //   onClick={props.handleVerVenta(f.original.IdRegistroVenta)}
                        >
                          { <i class="fas fa-edit"></i>}
                        </button>                       
                        <button
                          IdRegistroVenta={f.value}
                          value={f.original.IdRegistroVenta}
                          type="button"
                          className="btn btn-outline-danger ml-3"
                        //   onClick={props.handleAnularVenta(f.original.IdRegistroVenta)}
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
      </div>
    </>
  );
};

export default RegistrosVentasUI;
