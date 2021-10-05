import React from "react";
import {TIPO_STOCK} from "../../Global";
import {defaultGetHeaders, pfetch} from "../../helpers/wrappers";
import {setPreciosYDescuento} from "../../helpers/calcularVenta";
import {notificarError} from "../Almacenes/AlmacenNotify";
import ListaProductosPreventa from "../Preventas/ListaProductosPreventa";

export default class ProductPicker extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            isLoading: false,
            search: "",
            prods: [],
            isStockGood: true
        }
        this.timer = null
        this.onChangeOtherStock = this.onChangeOtherStock.bind(this)
        this.onKeyUpSearch = this.onKeyUpSearch.bind(this)
    }

    componentDidMount() {
        this.fetchProds()
    }

    onKeyUpSearch(e) {
        clearTimeout(this.timer)
        this.timer = setTimeout(this.doSearch, 5000)

        // const tipoStock = this.state.isStockGood ? TIPO_STOCK.CON_COMPROBANTE : TIPO_STOCK.SIN_COMPROBANTE;
        // if (e.key === "Enter" && this.state.prods.length === 1) {
        //     console.log("lmao")
        // }
        // if (e.shiftKey && e.key === "Enter" || this.state.search.length === 0) {
        //     this.fetchProds(tipoStock, this.state.search)
        // }
    }

    onKeyDownSearch(e) {
        clearTimeout(this.timer)
    }

    doSearch() {

    }

    fetchProds(idTipoStock = TIPO_STOCK.CON_COMPROBANTE, query = '') {
        pfetch({
                fetch: {
                    url: `/api/preVentas/?search=${query}&idTipoStock=${idTipoStock}`,
                    method: "GET",
                    headers: defaultGetHeaders()
                },
                before: () => this.setState({isLoading: true}),
                then: p => this._setProds(p),
                error: () => notificarError("No se pudo cargar los productos"),
                finally: () => this.setState({isLoading: false})
            }
        )
    }

    _setProds(prods) {
        const newProds = prods.productos.map(d => {
            const itemCalculado = setPreciosYDescuento(d)
            return {
                ...d,
                Precio: itemCalculado.PrecioVenta,
                Gratuito: parseInt(d.Gratuito)
            }
        })
        this.setState({prods: newProds})
    }

    onChangeOtherStock(e) {
        const checked = e.target.checked;
        this.setState({isStockGood: checked})
        this.fetchProds(checked ? TIPO_STOCK.CON_COMPROBANTE : TIPO_STOCK.SIN_COMPROBANTE)
    }

    render() {
        return (
            <>
                <div className="PreVBuscarProducto">

                    <input
                        type="text"
                        placeholder="Buscar Producto"
                        className="input__linea mr-2"
                        onKeyUp={this.onKeyUpSearch}
                        value={this.state.search}
                        onKeyDown={this.onKeyDownSearch}
                        onChange={e => this.setState({search: e.target.value})}
                    />

                    <label className="mr-2 mt-1">Stock con Comprobante</label>
                    <label className="checkbox-togglePreventa">
                        <div className="togglePreventa">
                            <input
                                type="checkbox"
                                name="filtroTipoStock"
                                className="toggle-state"
                                onChange={this.onChangeOtherStock}
                                checked={this.state.isStockGood}
                                disabled={this.state.isLoading}
                            />
                            <div className="togglePreventa-inner">
                                <div className="indicator"/>
                            </div>
                            <div className="active-bg"/>
                        </div>
                    </label>
                </div>

                <div className="form-group encabezadoPV">

                    <div className="preventa__tipo--comprobante">

                    </div>

                    <ListaProductosPreventa
                        load={this.state.isLoading}
                        productos={this.state.prods}
                        AddProductoInList={() => {
                        }}
                        checkedTipoStock={this.state.isStockGood}
                    />

                </div>

            </>
        );
    }
}
