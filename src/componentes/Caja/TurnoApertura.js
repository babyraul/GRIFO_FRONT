import React from "react";
import { BotonAperturarCaja } from "../Plantillas/Botones";
import Notify from "../Notify";
import _ from "lodash";
import { notificarError } from "../Almacenes/AlmacenNotify";

export default class TurnoApertura extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            cajas: [],
            dataC: { Cajas: [] },
            IdCaja: 0,
            GuardarEnAperturarCaja: false,
            ObservacionApertura: '',
            MontoInicial: 0,
            Observacion: '',
            Usuario: '',
            isLoading: false,
            islas: [],
            selectedIslas: [],
            grifosApiIsRunning: false,
        }
        this.handleChange = this.handleChange.bind(this);
        this.montoAperturaVacio = this.montoAperturaVacio.bind(this);
        this.AperturarTurno = this.AperturarTurno.bind(this);
    }

    async componentDidMount() {
        this.setState({ isLoading: true })
        await this.obtenerCajas();
        this.setState({ isLoading: false })

        const grifosApiIsRunning = await this.fetchApiIsRunning();

        this.setState({ grifosApiIsRunning });

        if (grifosApiIsRunning) {
            const islas = await this.obtenerIslas();
            this.setState({ islas });
            await this.obtenerIslasStatus();
        }
    }

    async fetchApiIsRunning() {
        try {
            const response = await fetch('http://192.168.212.237:8080/api/v1/ping');

            if (!response.ok) {
                return false;
            }

            const jsonData = await response.json();

            return jsonData.code == 'MFP-SURTIDORES';
        } catch (error) {
            return false;
        }
    }

    async obtenerIslas() {
        try {
            const response = await fetch('http://192.168.212.237:8080/api/v1/islas');
            const data = await response.json();
            return data.map(isla => ({...isla, busy: false}));
        } catch (error) {
            return [];
        }
    }

    async obtenerIslasStatus() {
        try {
            const response = await fetch('/api/third-party/grifo-islas-status');
            const data = await response.json();

            const busyIslas = data.map(isla => +isla);
            const freeIslas = this.state.islas.filter(isla => !busyIslas.includes(isla.id));

            this.setState({ islas: freeIslas });
        } catch (error) {
            console.error(error);
        }
    }

    async obtenerCajas() {
        try {
            const response = await fetch(`/api/cajas/cajas/SinTurnos`);
            const data = await response.json();
            if (data.Cajas.length !== 0)
                this.setState({
                    dataC: data,
                    IdCaja: data.Cajas[0].IdCaja,
                    GuardarEnAperturarCaja: false
                })
            else
                Notify("Registre una caja", "warning", 1500);
        } catch (error) {
            notificarError("Hubo un error al momento de obtener las cajas.")
        }
    }

    handleChange(e) {
        const { name, value } = e.target
        this.setState({
            [name]: e.target.getAttribute('type') === 'number' ? (_.isNumber(Number(value)) ? value : 0) : value
        })
    }

    montoAperturaVacio(e) {
        if (this.state.MontoInicial === '') {
            this.setState({
                MontoInicial: 0
            })
        }
    }


    async AperturarTurno(e) {
        e.preventDefault();
        try {
            const res = await fetch(`/api/cajas/aperturar/turno`, {
                method: 'POST',
                body: JSON.stringify({
                    IdCaja: this.state.IdCaja,
                    MontoInicial: this.state.MontoInicial,
                    Observacion: (() => {
                        if (this.state.Usuario.trim() == '') {
                            return this.state.ObservacionApertura
                        }

                        return `Usuario: ${this.state.Usuario} \n ${this.state.ObservacionApertura}`
                    })(),
                    GrifoIslas: this.state.selectedIslas.length > 0 ? this.state.selectedIslas.join(',') : null
                }),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            })
            const rpta = await res.json()
            window.location.reload();
        } catch (err) {
            console.log("err ", err)
            notificarError("Ha ocurrido un error al momento de aperturar turno")
        }
    }

    render() {
        return (
            <section className="modal-aperturar-caja">
                <form>
                    <div className="">
                        <div className="mt-4">
                            <b className="ml-2 mt-4 mr-2">Caja: </b>
                            <div className="input__Almacen mr-2 ml-2 caja-fondo-blanco-modal">
                                <select required className="input_sin_linea" name="IdCaja"
                                    onChange={this.handleChange} value={this.state.IdCaja}>{
                                        this.state.dataC.Cajas.map((obj) => {
                                            return <option key={obj.IdCaja} value={obj.IdCaja}>{obj.Nombre}</option>
                                        })}
                                </select>
                            </div>
                        </div>

                        <div className="mt-3">
                            <b className="ml-2 mt-4 mr-2">Monto Apertura: </b>
                            <div className="input__Almacen mr-2 ml-2 caja-fondo-blanco-modal">
                                <div className="row add-pad">
                                    <div className="mt-3 ml-2">
                                        S/.
                                    </div>
                                    <input
                                        name="MontoInicial"
                                        className="input_sin_linea mt-2 ml-1"
                                        type="number" step="any" min="0"
                                        value={this.state.MontoInicial}
                                        onFocus={(e) => e.target.select()}
                                        onChange={this.handleChange}
                                        onBlur={this.montoAperturaVacio}
                                    />
                                </div>
                            </div>
                        </div>

                        {this.state.grifosApiIsRunning && this.state.islas.length > 0 && <div className="mt-3 ">
                            <b className="ml-2 mt-4 mr-2">Islas disponibles: </b>
                            <div className="input__Almacen mr-2 ml-2">
                                <div className="row">
                                    {this.state.islas.filter(isla => !isla.busy).map((isla, index) => (
                                        <div key={index} className="col-4 mb-2">
                                            <div className="form-check">
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    id={`isla-${isla.id}`}
                                                    name="islas"
                                                    value={isla.id}
                                                    onChange={(e) => {
                                                        const selectedIslas = new Set([...this.state.selectedIslas]);

                                                        if (e.target.checked && !selectedIslas.has(e.target.value)) {
                                                            selectedIslas.add(e.target.value);
                                                        } else {
                                                            selectedIslas.delete(e.target.value);
                                                        }

                                                        this.setState({ selectedIslas: Array.from(selectedIslas) });
                                                    }}
                                                />
                                                <label className="form-check-label" htmlFor={`isla-${isla.id}`}>
                                                    Isla {isla.id}
                                                </label>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>}

                        <div className="">
                            <b className="ml-2 mt-4 mr-2">Usuario: </b>
                            <div className="input__Almacen mr-2 ml-2 caja-fondo-blanco-modal">
                                <input
                                    type="text"
                                    name="Usuario"
                                    className="input_sin_linea mt-2"
                                    value={this.state.Usuario}
                                    onChange={this.handleChange}
                                />
                            </div>
                        </div>

                        <div className="mt-3 ">
                            <b className="ml-2 mt-4 mr-2">Observación: </b>
                            <div className="input__Almacen mr-2 ml-2 caja-fondo-blanco-modal">
                                <input
                                    type="text"
                                    name="ObservacionApertura"
                                    className="input_sin_linea mt-2"
                                    value={this.state.ObservacionApertura}
                                    onChange={this.handleChange}
                                />
                            </div>
                        </div>
                        <div align="center" className="mb-2">
                            <BotonAperturarCaja title="Aperturar Caja"
                                className="mt-3 mb-3 boton-aperturar"
                                type="button"
                                onClick={_.debounce((e) => {
                                    this.AperturarTurno(e)
                                }, 3000)} />
                        </div>
                    </div>
                </form>
            </section>
        )
    }
}
