import React from "react";
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from "match-sorter";


const GestionPreventasUI = (props) => {
  return (
    <>
      <div>
        <h1>Preventas</h1>
      </div>
      <div>
        
        <ReactTable
          id="carrito"
          data={props.preventas}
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
                    accessor: d => props.formatDate(d.FechaEmision),
                    filterMethod: (filter, rows) =>
                      matchSorter(rows, filter.value, { keys: ["FechaEmision"] }),
                    filterAll: true
                  },
                {
                  Header: "Código",
                  id: "Codigo",
                  accessor: d => d.Codigo,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, { keys: ["Codigo"] }),
                  filterAll: true
                },
                
                {
                  Header: "Alias",
                  id: "Alias",
                  accessor: d => d.Alias,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["Alias"]
                    }),
                  filterAll: true
                },
                {
                  Header: "Número Documento",
                  id: "NroTipoDocumento",
                  accessor: d => d.NroTipoDocumento,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["NroTipoDocumento"]
                    }),
                  filterAll: true
                },
                {
                  Header: "Razón Social",
                  id: "RazonSocial",
                  accessor: d => d.RazonSocial,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["RazonSocial"]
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
                  Header: "Opciones",
                  id: "IdPreventa",
                  accessor: d => d.IdPreventa,
                  filterMethod: (filter, rows) =>
                    matchSorter(rows, filter.value, {
                      keys: ["IdPreventa"]
                    }),
                  Cell: f => {
                    return (
                      <div align="center">
                        <button
                          className="btn btn-outline-primary"
                          onClick={props.handleProcesaPreventa(f.original.IdPreventa)}
                        >
                          { <i class="fas fa-cash-register"></i>}
                        </button>                       
                        <button
                          IdPreventa={f.value}
                          value={f.original.IdPreventa}
                          type="button"
                          className="btn btn-outline-danger ml-3"
                          onClick={props.handleOnDeletePreventa(f.original.IdPreventa)}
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

export default GestionPreventasUI;
