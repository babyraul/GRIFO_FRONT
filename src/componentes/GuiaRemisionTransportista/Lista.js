import React, { useState, useEffect } from 'react';
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from 'match-sorter';
import { useHistory } from 'react-router-dom';


function Lista() {
    const history = useHistory();
    const [guias, setGuias] = useState([]);

    useEffect(() => {
        getGuias();
    }, []);

    const getGuias = async () => {
        const response = await fetch('/api/guias-remision-transportista/');
        const data = await response.json();
        setGuias(data);

        debugger
    }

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
                    data={guias}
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
                                    Header: "Fecha Emisión",
                                    id: "fechaEmision",
                                    width: 120,
                                    accessor: d => d.fechaEmision,
                                    filterMethod: (filter, rows) =>
                                        matchSorter(rows, filter.value, {keys: ["fechaEmision"]}),
                                    filterAll: true
                                },
                                {
                                    Header: "Fecha Traslado",
                                    id: "fechaTraslado",
                                    width: 120,
                                    accessor: d => d.fechaTraslado,
                                    filterMethod: (filter, rows) =>
                                        matchSorter(rows, filter.value, {keys: ["fechaTraslado"]}),
                                    filterAll: true
                                },
                                {
                                    Header: "Remitente",
                                    id: "razonSocialRemitente",
                                    width: 280,
                                    accessor: d => d.razonSocialRemitente,
                                    filterMethod: (filter, rows) =>
                                        matchSorter(rows, filter.value, {keys: ["razonSocialRemitente"]}),
                                    filterAll: true
                                },
                                {
                                    Header: "Destinatario",
                                    id: "razonSocialDestinatario",
                                    width: 280,
                                    accessor: d => d.razonSocialDestinatario,
                                    filterMethod: (filter, rows) =>
                                        matchSorter(rows, filter.value, {keys: ["razonSocialDestinatario"]}),
                                    filterAll: true
                                },
                                {
                                    Header: "Peso",
                                    id: "Peso",
                                    width: 80,
                                    accessor: d => `${d.Peso} Kg`,
                                    filterMethod: (filter, rows) =>
                                        matchSorter(rows, filter.value, {keys: ["Peso"]}),
                                    filterAll: true
                                },
                                {
                                    Header: "Observaciones",
                                    id: "observaciones",
                                    width: 150,
                                    accessor: d => d.observaciones,
                                    filterMethod: (filter, rows) =>
                                        matchSorter(rows, filter.value, {keys: ["observaciones"]}),
                                    filterAll: true
                                },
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
