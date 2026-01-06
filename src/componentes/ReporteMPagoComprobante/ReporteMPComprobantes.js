import React from "react";
import moment from "moment";
import Select from 'react-select';

class ReporteMPComprobantes extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            IdCaja: 0,
            dataCaj: {
                cajasSucursal: []
            },
            fechaBusquedaInicio: moment().format('YYYY-MM-DD'),
            fechaBusquedaFin: moment().format('YYYY-MM-DD'),
            isLoading: false,
            error: null,
            selectedCajaOption: null // Nuevo estado para react-select
        }

        this.limpiarData = this.limpiarData.bind(this);
        this.handleChangeFechaBusqueda = this.handleChangeFechaBusqueda.bind(this);
        this.handleChangeCajaSelect = this.handleChangeCajaSelect.bind(this);
    }

    // CORRECCIÓN 1: Llamar obtenerCajas cuando el componente se monta
    componentDidMount() {
        this.obtenerCajas();
    }

    obtenerCajas = async () => {
        this.setState({ isLoading: true });
        try {
            const response = await fetch(`/api/turnos/cajas/comprobante`);
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            const data = await response.json();
            console.log('Datos recibidos:', data); // Para depuración
            
            this.setState({
                isLoading: false,
                dataCaj: data,
                extImg: data.extImg,
                error: null
            });
        } catch (error) {
            console.error('Error al obtener cajas:', error);
            this.setState({
                isLoading: false, 
                error: error.message,
                dataCaj: { cajasSucursal: [] } // Asegurar array vacío en error
            });
        }
    }

    // CORRECCIÓN 2: Manejo correcto para react-select
    handleChangeCajaSelect = (selectedOption) => {
        console.log('Caja seleccionada:', selectedOption); // Para depuración
        
        if (selectedOption) {
            this.setState({
                IdCaja: selectedOption.IdCaja || selectedOption.value,
                selectedCajaOption: selectedOption
            }, () => {
                // Callback después de actualizar estado
                console.log('IdCaja actual:', this.state.IdCaja);
                if (this.state.IdCaja === 0) {
                    this.setState({ IdTurno: 0 });
                }
                this.setState({ mostrarTurno: true });
                this.limpiarData();
            });
        } else {
            // Si se limpia el select
            this.setState({
                IdCaja: 0,
                selectedCajaOption: null,
                IdTurno: 0,
                mostrarTurno: false
            });
            this.limpiarData();
        }
    }

    handleChangeFechaBusqueda = async (e) => {
        const {name, value} = e.target;
        this.setState({
            [name]: value,
            PDF: true,
            IdTurno: 0,
        });
        this.limpiarData();
    }

    ToDay = () => {
        return moment().format('YYYY-MM-DD');
    }

    // Método original para select nativo (opcional)
    handleChangeCaja = (e) => {
        const value = parseInt(e.target.value);
        this.setState({
            IdCaja: value
        });
        if (value === 0) {
            this.setState({ IdTurno: 0 });
        }
        this.setState({ mostrarTurno: true });
        this.limpiarData();
    }

    limpiarData = async () => {
        this.setState({ 
            IdTurno: 0,
            datosReporte: {} 
        });
        // await this.obtenerTurnos(0, false); // Comenta si no existe este método
    }

    render() {
        const { isLoading, error, dataCaj, selectedCajaOption } = this.state;
        
        // Preparar opciones para react-select
        const cajaOptions = dataCaj.cajasSucursal.map(caja => ({
            value: caja.IdCaja,
            label: caja.Nombre,
            IdCaja: caja.IdCaja,
            Nombre: caja.Nombre
        }));

        return (
            <div className="container">
                {/* Indicador de carga y error */}
                {isLoading && (
                    <div className="alert alert-info">Cargando cajas...</div>
                )}
                
                {error && (
                    <div className="alert alert-danger">
                        Error al cargar cajas: {error}
                        <button onClick={this.obtenerCajas} className="btn btn-sm btn-secondary ml-2">
                            Reintentar
                        </button>
                    </div>
                )}

                <div className="row mt-5">
                    <div className="col-sm">
                        {/* <BotonCancelar2
                            onClick={() => this.props.history.goBack()}
                            className="ml-4 mb-2 mt-2"
                        /> */}
                    </div>
                </div>

                <div className="justify-content-center contenedor-fecha-fpay caja-fondo-blanco-m-2">
                    <div className='col-12 col-md-6'>
                        <div className="col-sm-auto">
                            <b style={{ color: "red" }}>* </b> Inicio:
                        </div>
                        <div className="col-sm">
                            <input 
                                required
                                name="fechaBusquedaInicio"
                                className="input__lineaTurnos"
                                onChange={this.handleChangeFechaBusqueda}
                                defaultValue={this.state.fechaBusquedaInicio}
                                type="date"
                                max={this.ToDay()} 
                            />
                        </div>
                    </div>
                    <div className='col-12 col-md-6'>
                        <div className="col-sm-auto">
                            <b style={{ color: "red" }}>* </b> Cierre:
                        </div>
                        <div className="col-sm">
                            <input 
                                required
                                name="fechaBusquedaFin"
                                className="input__lineaTurnos ml-2"
                                onChange={this.handleChangeFechaBusqueda}
                                defaultValue={this.state.fechaBusquedaFin}
                                type="date"
                                min={this.state.fechaBusquedaInicio}
                                max={this.ToDay()}
                            />
                        </div>
                    </div>
                </div>

                <div className="caja-fondo-blanco-m-2 row mt-3 ml-auto mr-auto">
                    <div className="col-sm-auto">
                        <b style={{color: "red"}}>* </b> Cajas:
                    </div>
                    <div className="col-sm">
                        {/* Opción 1: Select nativo (más simple) */}
                        {/*
                        <select 
                            required 
                            className="input__lineaTurnos" 
                            name="IdCaja"
                            onChange={this.handleChangeCaja} 
                            value={this.state.IdCaja}
                        >
                            <option value={0}>Seleccionar Caja</option>
                            {dataCaj.cajasSucursal.map((obj) => (
                                <option key={obj.IdCaja} value={obj.IdCaja}>
                                    {obj.Nombre}
                                </option>
                            ))}
                        </select>
                        */}

                        {/* Opción 2: react-select (corregido) */}
                        <Select
                            name="IdCaja"
                            value={selectedCajaOption}
                            onChange={this.handleChangeCajaSelect}
                            options={cajaOptions}
                            placeholder="Seleccionar Caja"
                            isClearable
                            isLoading={isLoading}
                            noOptionsMessage={() => "No hay cajas disponibles"}
                            styles={{
                                control: (base) => ({
                                    ...base,
                                    border: "1px solid #ccc",
                                    borderRadius: "4px"
                                })
                            }}
                        />
                        
                        {/* Debug: Mostrar cantidad de cajas */}
                        <small className="text-muted">
                            {dataCaj.cajasSucursal.length} cajas disponibles
                        </small>
                    </div>
                </div>
            </div>
        )
    }
}

export default ReporteMPComprobantes;