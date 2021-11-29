import React from 'react';
import {defaultGetHeaders, pfetch} from "../helpers/wrappers";
import {notificarError} from "./Almacenes/AlmacenNotify";

export default class PriceConsulter extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            isLoading: true,
            prods: [],
            search: "",
            cleanSearch: true
        }
        this.fetchProds = this.fetchProds.bind(this)
        this.onSubmitSearch = this.onSubmitSearch.bind(this)
    }

    componentDidMount() {
        this.fetchProds(this.state.search)
    }

    fetchProds(search) {
        pfetch({
            fetch: {
                url: `/api/prices/?search=${search}`,
                headers: defaultGetHeaders(),
            },
            before: () => this.setState({isLoading: true}),
            then: (data) => this.setState({
                prods: data.map(d => {
                    return {
                        ...d,
                        precio: Boolean(d.afectacionFree) ? d.precio : d.precio * 1.18
                    }
                })
            }),
            finally: () => this.setState({isLoading: false, search: this.state.cleanSearch ? '' : this.state.search}),
            error: () => notificarError("No se puedieron encontrar los productos")
        })
    }

    onSubmitSearch(e) {
        e.preventDefault()
        this.fetchProds(this.state.search)
    }

    render() {
        const {isLoading, prods, search, cleanSearch} = this.state
        return (
            <div className="container">
                <div className="row">
                    <h1>Consultador de precios</h1>
                </div>
                <div className="row">
                    <form style={{display: "contents"}} onSubmit={this.onSubmitSearch}>
                        <div className="col-sm">
                            <input placeholder="Ingrese el nombre o código del producto y luego presione enter"
                                   type="text"
                                   className="form-control" value={search} onChange={e => {
                                const val = e.target.value
                                this.setState({search: val})
                            }}/>
                        </div>
                        <div className="col-sm">
                            <button className="btn btn-outline-primary">Buscar</button>
                        </div>
                    </form>
                </div>
                <div className="row ml-1 mt-2">
                    Limpiar texto de búsqueda al momento de buscar
                    <input className="ml-2" type="checkbox" checked={cleanSearch} onChange={e => {
                        const checked = e.target.checked
                        this.setState({
                            cleanSearch: checked
                        })
                    }}/>
                </div>
                <div className="row mt-3">
                    {isLoading ? (
                        <div className="d-flex justify-content-center">
                            <div className="spinner-border" role="status"/>
                        </div>
                    ) : (
                        <table className="table table-hover">
                            <thead>
                            <tr>
                                <th scope="col">#</th>
                                <th scope="col">Producto</th>
                                <th scope="col">Precio S:/</th>
                            </tr>
                            </thead>
                            <tbody>
                            {prods.map((p, i) => <tr key={i}>
                                <td>{i + 1}</td>
                                <td>{p.descripcion}</td>
                                <td>{Number(p.precio).toFixed(6)}</td>
                            </tr>)}
                            {prods.length === 0 ? <tr>
                                <td><strong>No se encontraron productos</strong></td>
                            </tr> : null}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        )
    }
}
