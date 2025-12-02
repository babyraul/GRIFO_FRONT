import React from "react";
import ControlCProductosSucursalesUI from "./ControlCProductosSucursalesUI";
import { notificarError, notificationSuccess } from "../Almacenes/AlmacenNotify";
import PageError from "../PageError";
import PageLoading from "../PageLoading";
import ProductoService from "../../services/ProductoService";

class ControlCProductosSucursales extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            data: [],
            isLoading: false,
            error: null,
            sucursales: [],
            table: {
                pageSize: 10,
                page: 0,
                sorted: [],
                filtered: [],
                isLoading: false,
                pages: -1,
            },
            filtros: {
                fechaInicio: null,
                fechaFin: null
            }
        };
        this.prodService = new ProductoService();
        this.fetchTimeout = null;
    }

    componentDidMount() {
        this.cargarDatos();
    }

    componentWillUnmount() {
        if (this.fetchTimeout) {
            clearTimeout(this.fetchTimeout);
        }
    }

    cargarDatos = async (filtrosAdicionales = {}) => {
        try {
            this.setState({ isLoading: true, table: { ...this.state.table, isLoading: true } });
            
            const { table, filtros } = this.state;
            const params = {
                page: table.page,
                pageSize: table.pageSize,
                sorted: table.sorted,
                filtered: table.filtered,
                ...filtrosAdicionales
            };

            let resultado;
            
            if (filtros.fechaInicio && filtros.fechaFin) {
                resultado = await this.prodService.obtenerStockVentasCompras(
                    filtros.fechaInicio,
                    filtros.fechaFin,
                    params
                );
            } else {
                resultado = await this.prodService.filtrarSucursalesProds(params);
            }

            this.setState({
                data: resultado.productos || [],
                sucursales: resultado.sucursales || [],
                table: {
                    ...table,
                    pages: resultado.pages || 1,
                    isLoading: false
                },
                isLoading: false
            });

            const cantidadProductos = resultado.productos?.length || 0;
            if (cantidadProductos > 0) {
                notificationSuccess(`${cantidadProductos} productos encontrados`);
            }
        } catch (error) {
            console.error('Error cargando datos:', error);
            notificarError("Error al cargar los datos de productos");
            this.setState({
                error,
                isLoading: false,
                table: { ...this.state.table, isLoading: false }
            });
        }
    };

    manejarFiltroTabla = (state, instance) => {
        this.setState(
            { table: { ...this.state.table, ...state } },
            () => {
                if (this.fetchTimeout) clearTimeout(this.fetchTimeout);
                this.fetchTimeout = setTimeout(() => {
                    this.cargarDatos();
                }, 300);
            }
        );
    };

    manejarCambioFechas = ({ fechaInicio, fechaFin }) => {
        this.setState(
            { 
                filtros: { fechaInicio, fechaFin },
                table: { ...this.state.table, page: 0 }
            },
            () => {
                this.cargarDatos();
            }
        );
    };

    manejarCambioPagina = (page) => {
        this.setState(
            { table: { ...this.state.table, page } },
            () => this.cargarDatos()
        );
    };

    manejarCambioPageSize = (pageSize, page) => {
        this.setState(
            { table: { ...this.state.table, pageSize, page } },
            () => this.cargarDatos()
        );
    };

    render() {
        const { isLoading, error, data, table, sucursales, filtros } = this.state;
        
        if (error) {
            return <PageError error={error} />;
        }

        return (
            <div id="productosContainer">
                {isLoading && <PageLoading />}
                <ControlCProductosSucursalesUI
                    onFilterProds={this.manejarFiltroTabla}
                    onFilterChange={this.manejarCambioFechas}
                    onChangePage={this.manejarCambioPagina}
                    onChangePageSize={this.manejarCambioPageSize}
                    tableInfo={table}
                    data={data}
                    sucursales={sucursales}
                    periodo={filtros}
                    isLoading={isLoading}
                    history={this.props.history}
                />
            </div>
        );
    }
}

export default ControlCProductosSucursales;