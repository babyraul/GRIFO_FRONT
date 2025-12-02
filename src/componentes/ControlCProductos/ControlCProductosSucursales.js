// ControlCProductosSucursales.js (componente padre)
import React from "react";
import ControlCProductosSucursalesUI from "./ControlCProductosSucursalesUI";
import { notificarError } from "../Almacenes/AlmacenNotify";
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
            table: {
                pageSize: 50,
                sorted: false,
                filtered: false,
                isLoading: true,
                pages: -1,
            },
            filterParams: {},
            fechaInicio: null,
            fechaFin: null
        };
        this.prodService = new ProductoService();
        this.onFilterProds = this.onFilterProds.bind(this);
        this.onFilterChange = this.onFilterChange.bind(this);
        this.setTableState = this.setTableState.bind(this);
    }

    async onFilterProds(state, instance) {
        this.setTableState({isLoading: true});
        const params = {
            page: state.page,
            pageSize: state.pageSize,
            sorted: state.sorted,
            filtered: state.filtered
        }
        
        this.setState({filterParams: params});
        
        try {
            const { fechaInicio, fechaFin } = this.state;
            
            let prods;
            
            if (fechaInicio && fechaFin) {
                // Usar la nueva función que combina stock y ventas
                prods = await this.prodService.obtenerStockConVentas(
                    fechaInicio,
                    fechaFin,
                    params
                );
            } else {
                // Usar función original (solo stock)
                prods = await this.prodService.filtrarSucursalesProds(params);
            }
            
            const prodsClean = prods.productos.filter(x => x);
            
            if (prodsClean) {
                this.setState({data: prodsClean});
                this.setTableState({pages: prods.pages || 1});
            } else {
                notificarError("No se ha podido filtrar los productos");
            }
        } catch (error) {
            console.error('Error al filtrar productos:', error);
            notificarError("Error al obtener datos de productos y ventas");
        } finally {
            this.setTableState({isLoading: false});
        }
    }

    onFilterChange({ fechaInicio, fechaFin }) {
        this.setState(
            { fechaInicio, fechaFin },
            () => {
                // Refrescar datos cuando cambian las fechas
                if (this.state.filterParams.page !== undefined) {
                    this.onFilterProds(this.state.filterParams);
                }
            }
        );
    }

    setTableState(newTableState) {
        this.setState((localState) => ({
            table: {
                ...localState.table,
                ...newTableState,
            }
        }));
    }

    render() {
        const {isLoading, error} = this.state;
        if (isLoading) {
            return <PageLoading/>;
        }
        if (error) {
            return <PageError error={this.state.error}/>;
        }
        return (
            <div id="productosContainer">
                <ControlCProductosSucursalesUI
                    onFilterProds={this.onFilterProds}
                    onFilterChange={this.onFilterChange}
                    tableInfo={this.state.table}
                    data={this.state.data}
                    history={this.props.history}
                />
            </div>
        );
    }
}

export default ControlCProductosSucursales;