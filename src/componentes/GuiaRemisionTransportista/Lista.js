import React from 'react';
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from 'match-sorter';
import { useHistory } from 'react-router-dom';


function Lista() {
    const history = useHistory();

    const handleNewGuia = () => {
        history.push('/guia-remision-transportista/0');
    }

    return <section className='ventas-fpay-section-vh' style={{height: '100vh'}}>
        <div className="container pt-5">
            <div className="row mb-3">
                <div className="col-12">
                    <button title="Nueva Guía de Remisión" className="ml-3 btn btn-outline-primary btn-verde-mfp mb-2" onClick={handleNewGuia}>
                        Nueva guía
                    </button>
                </div>
                <div className="col-12">
                <ReactTable
                    data={[]}
                    filterable
                    defaultFilterMethod={(filter, row) =>
                        String(row[filter.id]) === filter.value}
                    columns={[
                        {
                            columns: [
                                {
                                    Header: "Acciones",
                                    accessor: "Editar",
                                    maxWidth: 450,
                                    minWidth: 150,
                                    width: 150,
                                    wrap: true,
                                    filterable: false,
                                },
                                {
                                    Header: "Guía",
                                    id: "SerieNumeroComprobante",
                                    width: 150,
                                    accessor: d => d.SerieNumeroComprobante,
                                    filterMethod: (filter, rows) =>
                                        matchSorter(rows, filter.value, {keys: ["SerieNumeroComprobante"]}),
                                    filterAll: true
                                },
                                {
                                    Header: "Motivo",
                                    id: "MotivoDeTraslado",
                                    width: 200,
                                    accessor: d => d.MotivoDeTraslado,
                                    filterMethod: (filter, rows) =>
                                        matchSorter(rows, filter.value, {keys: ["MotivoDeTraslado"]}),
                                    filterAll: true
                                },
                                {
                                    Header: "Inicio de traslado",
                                    id: "FechaInicioTraslado",
                                    width: 150,
                                    accessor: d => d.FechaInicioTraslado,
                                    filterMethod: (filter, rows) =>
                                        matchSorter(rows, filter.value, {keys: ["FechaInicioTraslado"]}),
                                    filterAll: true
                                },
                                {
                                    Header: "Vehiculo",
                                    id: "Vehiculo",
                                    width: 100,
                                    accessor: d => d.Vehiculo,
                                    filterMethod: (filter, rows) =>
                                        matchSorter(rows, filter.value, {keys: ["Vehiculo"]}),
                                    filterAll: true
                                },
                                {
                                    Header: "Transportista",
                                    id: "Transportista",
                                    width: 100,
                                    accessor: d => d.Transportista,
                                    filterMethod: (filter, rows) =>
                                        matchSorter(rows, filter.value, {keys: ["Transportista"]}),
                                    filterAll: true
                                },
                                {
                                    Header: "Direccion de Llegada",
                                    id: "DireccionLlegada",
                                    width: 200,
                                    accessor: d => d.DireccionLlegada,
                                    filterMethod: (filter, rows) =>
                                        matchSorter(rows, filter.value, {keys: ["DireccionLlegada"]}),
                                    filterAll: true
                                }
                                ,
                            ]
                        },
                    ]}
                    defaultPageSize={5}
                    className="-striped -highlight"
                    previousText='Anterior'
                    nextText='Siguiente'
                    loadingText='Cargando...'
                    noDataText='No se encontraron registros'
                    pageText='Página'
                    ofText='de'
                    rowsText='filas'
                    pageSizeOptions={[5, 10, 20, 25, 50, 100]}
                />
                </div>
            </div>
        </div>
    </section>
}

export default Lista;
