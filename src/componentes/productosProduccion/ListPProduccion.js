import React from "react";
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from "match-sorter";
import { notificarError } from "../Almacenes/AlmacenNotify";

class ProductosProduccion extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            productos: [],
            loading: true,
            error: null,
            pages: 0,
            pageSize: 10,
            page: 0,
            sorted: [],
            filtered: []
        };
    }

    async listProductos() {
        this.setState({loading: true, error: null});
        try {
            const response = await fetch('/api/productosProduccion');
            if (!response.ok) {
                throw new Error(`Error fetching productos: ${response.statusText}`);
            }
            const data = await response.json();
            this.setState({
                productos: data.productos, 
                loading: false,
                pages: data.pages || Math.ceil(data.productos.length / this.state.pageSize)
            });
        } catch (error) {
            this.setState({error: error.message, loading: false});
            notificarError(`Error loading productos: ${error.message}`);
        }
    }

    componentDidMount() {
        this.listProductos();
    }

    async onFilterProds(state, instance) {
        this.setState({loading: true});
        
        const params = {
            page: state.page,
            pageSize: state.pageSize,
            sorted: state.sorted,
            filtered: state.filtered
        };

        try {
            const response = await fetch('/api/productosProduccion/filter', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(params)
            });
            
            if (!response.ok) {
                throw new Error(`Error filtering productos: ${response.statusText}`);
            }
            
            const prods = await response.json();
            const prodsClean = prods.productos.filter(x => x);
            
            if (prodsClean) {
                this.setState({
                    productos: prodsClean,
                    pages: prods.pages,
                    page: state.page,
                    pageSize: state.pageSize,
                    sorted: state.sorted,
                    filtered: state.filtered,
                    loading: false
                });
            } else {
                notificarError("No se ha podido filtrar los productos");
                this.setState({loading: false});
            }
        } catch (error) {
            this.setState({error: error.message, loading: false});
            notificarError(`Error filtering productos: ${error.message}`);
        }
    }

    render() {
        const { productos, loading, pages, pageSize } = this.state;

        return (
            <div>
                <section className="ventas-fpay-section-vh pt-5">
                    <div className="container">
                        <ReactTable 
                            id="table-productos-to-xls"
                            data={productos}
                            loading={loading}
                            manual
                            filterable
                            sortable
                            pages={pages}
                            pageSize={pageSize}
                            onFetchData={this.onFilterProds.bind(this)}
                            defaultFilterMethod={(filter, row) =>
                                String(row[filter.id]).toLowerCase().includes(filter.value.toLowerCase())
                            }
                            defaultSorted={[{ id: 'Codigo', desc: false }]}
                            columns={[
                                {
                                    columns: [
                                        {
                                            Header: 'Código',
                                            accessor: 'Codigo',
                                            width: 120,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["Codigo"] }),
                                            filterAll: true,
                                        },
                                        {
                                            Header: 'Nombre',
                                            accessor: 'Nombre',
                                            minWidth: 250,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["Nombre"] }),
                                            filterAll: true,
                                        },
                                        {
                                            Header: 'Categoria',
                                            accessor: 'Categoria',
                                            minWidth: 120,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["Categoria"] }),
                                            filterAll: true,
                                        },
                                        
                                        {
                                            Header: 'Unidad',
                                            accessor: 'Unidad',
                                            width: 150,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["Unidad"] }),
                                            filterAll: true,
                                        },
                                        {
                                            Header: 'Estado',
                                            accessor: 'Estado',
                                            width: 120,
                                            filterMethod: (filter, row) => {
                                                if (filter.value === "all") {
                                                    return true;
                                                }
                                                return row[filter.id] === filter.value;
                                            },
                                            Filter: ({ filter, onChange }) => (
                                                <select
                                                    onChange={event => onChange(event.target.value)}
                                                    style={{ width: "100%" }}
                                                    value={filter ? filter.value : "all"}
                                                >
                                                    <option value="all">Todos</option>
                                                    <option value="ACTIVO">ACTIVO</option>
                                                    <option value="INACTIVO">INACTIVO</option>
                                                </select>
                                            ),
                                            Cell: ({ value }) => (
                                                <span
                                                    className={`badge ${
                                                        value === 'ACTIVO' 
                                                            ? 'badge-success' 
                                                            : 'badge-danger'
                                                    }`}
                                                >
                                                    {value}
                                                </span>
                                            )
                                        }
                                    ]
                                }
                            ]}
                            defaultPageSize={10}
                            className="-striped -highlight"
                            previousText="Anterior"
                            nextText="Siguiente"
                            loadingText="Cargando..."
                            noDataText="No se encontraron productos"
                            pageText="Página"
                            ofText="de"
                            rowsText="filas"
                            // getTrProps={(state, rowInfo) => {
                            //     if (rowInfo && rowInfo.row) {
                            //         return {
                            //             style: {
                            //                 background: rowInfo.row.Estado === 'INACTIVO' ? '#f8f9fa' : 'white',
                            //                 color: rowInfo.row.Estado === 'INACTIVO' ? '#6c757d' : 'inherit'
                            //             }
                            //         };
                            //     }
                            //     return {};
                            // }}
                        />
                    </div>
                </section>
            </div>
        );
    }
}

export default ProductosProduccion;