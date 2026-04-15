import React from "react";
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
            isAperturando: false,
        }
        this.handleChange = this.handleChange.bind(this);
        this.montoAperturaVacio = this.montoAperturaVacio.bind(this);
        this.AperturarTurno = this.AperturarTurno.bind(this);
        this.handleBotonAperturar = this.handleBotonAperturar.bind(this);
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
            const response = await fetch('http://localhost:8080/api/v1/ping');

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
            const response = await fetch('http://localhost:8080/api/v1/islas');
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


    handleAperturarClick = _.debounce(async (e) => {
        await this.AperturarTurno(e);
    }, 3000);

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
            this.setState({ isAperturando: false });
        }
    }

    handleBotonAperturar(e) {
        this.setState({ isAperturando: true });
        this.handleAperturarClick(e);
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
                            <div className="islas-buttons-container">
                                {this.state.islas.filter(isla => !isla.busy).map((isla, index) => (
                                    <button
                                        key={index}
                                        type="button"
                                        className={`isla-btn ${this.state.selectedIslas.includes(isla.id) ? 'active' : ''}`}
                                        onClick={() => {
                                            const isSelected = this.state.selectedIslas.includes(isla.id);
                                            let newSelectedIslas;
                                            
                                            if (!isSelected) {
                                                newSelectedIslas = [...this.state.selectedIslas, isla.id];
                                            } else {
                                                newSelectedIslas = this.state.selectedIslas.filter(id => id !== isla.id);
                                            }
                                            
                                            this.setState({ selectedIslas: newSelectedIslas });
                                        }}
                                    >
                                        <span className="isla-btn-icon">⛽</span>
                                        <span className="isla-btn-text">Isla {isla.id}</span>
                                    </button>
                                ))}
                            </div>
                        </div>}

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
                            <button 
                                type="button"
                                className="mt-3 mb-3 boton-aperturar"
                                onClick={this.handleBotonAperturar}
                                disabled={this.state.isAperturando}
                                style={{
                                    backgroundColor: this.state.isAperturando ? '#6c757d' : '#01a59c',
                                    color: 'white',
                                    border: 'none',
                                    padding: '10px 20px',
                                    borderRadius: '5px',
                                    cursor: this.state.isAperturando ? 'not-allowed' : 'pointer',
                                    fontSize: '16px',
                                    fontWeight: 'bold',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '10px',
                                    minWidth: '180px',
                                    width: '100%'
                                }}
                            >
                                {this.state.isAperturando ? (
                                    <span className="p-0 m-0">
                                        Aperturando caja
                                        <span className="dots-animation p-0 m-0 ml-2">
                                            <span className="p-0 m-0">.</span>
                                            <span className="p-0 m-0">.</span>
                                            <span className="p-0 m-0">.</span>
                                        </span>
                                    </span>
                                ) : <span className="p-0 m-0">
                                    Aperturar Caja
                                </span>}
                            </button>
                            <style>{`
                                .islas-buttons-container {
                                    display: flex;
                                    flex-wrap: wrap;
                                    gap: 0.5rem;
                                    margin: 0.75rem;
                                    padding: 0.75rem;
                                    background-color: #f8f9fa;
                                    border-radius: 8px;
                                }

                                .isla-btn {
                                    display: flex;
                                    align-items: center;
                                    gap: 0.4rem;
                                    padding: 0.5rem 0.9rem;
                                    border: 2px solid #ddd;
                                    border-radius: 6px;
                                    background-color: white;
                                    cursor: pointer;
                                    font-size: 0.85rem;
                                    font-weight: 500;
                                    color: #333;
                                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                                    user-select: none;
                                    outline: none;
                                    white-space: nowrap;
                                }

                                .isla-btn:hover {
                                    border-color: #01a59c;
                                    background-color: #f0fffe;
                                    transform: translateY(-1px);
                                    box-shadow: 0 3px 8px rgba(1, 165, 156, 0.1);
                                }

                                .isla-btn.active {
                                    border-color: #01a59c;
                                    background: linear-gradient(135deg, #01a59c 0%, #019c8f 100%);
                                    color: white;
                                    font-weight: 600;
                                    box-shadow: 0 4px 12px rgba(1, 165, 156, 0.25);
                                    transform: translateY(-1px);
                                }

                                .isla-btn.active:hover {
                                    box-shadow: 0 6px 14px rgba(1, 165, 156, 0.35);
                                    transform: translateY(-2px);
                                }

                                .isla-btn:active {
                                    transform: translateY(0);
                                }

                                .isla-btn-icon {
                                    font-size: 1rem;
                                    opacity: 0.7;
                                    transition: all 0.3s ease;
                                    flex-shrink: 0;
                                }

                                .isla-btn.active .isla-btn-icon {
                                    opacity: 1;
                                    transform: scale(1.1);
                                }

                                .isla-btn-text {
                                    font-weight: inherit;
                                    letter-spacing: 0.2px;
                                }

                                .dots-animation span {
                                    animation: blink 1.4s infinite;
                                    animation-fill-mode: both;
                                }
                                .dots-animation span:nth-child(1) {
                                    animation-delay: 0s;
                                }
                                .dots-animation span:nth-child(2) {
                                    animation-delay: 0.2s;
                                }
                                .dots-animation span:nth-child(3) {
                                    animation-delay: 0.4s;
                                }
                                @keyframes blink {
                                    0%, 20% {
                                        opacity: 0;
                                    }
                                    40% {
                                        opacity: 1;
                                    }
                                    100% {
                                        opacity: 0;
                                    }
                                }
                            `}</style>
                        </div>
                    </div>
                </form>
            </section>
        )
    }
}
