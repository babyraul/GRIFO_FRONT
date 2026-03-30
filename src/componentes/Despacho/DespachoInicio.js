import React from 'react';
import DespachoTurno from './DespachoTurno';
import '../styles/Despacho.css';


class DespachoInicio extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      tabActiva: 'turno',
      turnoActivo: null,
      despachos: [],
      cargando: false,
      error: null,
      exito: null
    };
  }

  componentDidMount() {
    this.cargarTurnoActivo();
  }

  cargarTurnoActivo = async () => {
    this.setState({ cargando: true });
    try {
      const response = await fetch('/api/despacho/turno/activo', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });

      const data = await response.json();

      if (data.success === true && data.turno) {
        this.setState({ 
          turnoActivo: data.turno,
          cargando: false
        });
      } else {
        this.setState({ 
          turnoActivo: null,
          cargando: false
        });
      }
    } catch (err) {
      console.error('Error al cargar turno activo:', err);
      this.setState({ cargando: false });
    }
  }

  handleTabChange = (tab) => {
    this.setState({ tabActiva: tab });
  }

  handleTurnoAbierto = (turnoNuevo) => {
    this.setState({ 
      turnoActivo: turnoNuevo,
      exito: 'Turno abierto correctamente',
      tabActiva: 'despachos'
    });
    setTimeout(() => this.setState({ exito: null }), 3000);
  }

  handleTurnoCerrado = () => {
    this.setState({ 
      turnoActivo: null,
      exito: 'Turno cerrado correctamente',
      tabActiva: 'turno'
    });
    setTimeout(() => this.setState({ exito: null }), 3000);
  }

  handleError = (error) => {
    this.setState({ error });
    setTimeout(() => this.setState({ error: null }), 5000);
  }

  render() {
    const { tabActiva, turnoActivo, cargando, error, exito } = this.state;
    const { usuario } = this.props;

    return (
      <div className="despacho-container">
        <div className="despacho-header">
          <h1>Gestión de Despacho</h1>
          {turnoActivo && (
            <div className="turno-badge">
              <span>Turno #{turnoActivo.IdTurnoDespacho}</span>
              <span className="turno-hora">
                {new Date(turnoActivo.FechaApertura).toLocaleTimeString()}
              </span>
            </div>
          )}
        </div>

        {error && (
          <div className="despacho-alert alert-error">
            <strong>Error:</strong> {error}
          </div>
        )}

        {exito && (
          <div className="despacho-alert alert-success">
            {exito}
          </div>
        )}

        {cargando && (
          <div className="despacho-loading">Cargando...</div>
        )}

        {!turnoActivo ? (
          <DespachoTurno
            usuario={usuario}
            onTurnoAbierto={this.handleTurnoAbierto}
            onError={this.handleError}
          />
        ) : (
          <div className="despacho-tabs">
            <div className="tabs-header">
              <button
                className={`tab-button ${tabActiva === 'turno' ? 'active' : ''}`}
                onClick={() => this.handleTabChange('turno')}
              >
                Gestión de Turno
              </button>
              <button
                className={`tab-button ${tabActiva === 'despachos' ? 'active' : ''}`}
                onClick={() => this.handleTabChange('despachos')}
              >
                Despachos
              </button>
              <button
                className={`tab-button ${tabActiva === 'reportes' ? 'active' : ''}`}
                onClick={() => this.handleTabChange('reportes')}
              >
                Reportes
              </button>
            </div>

            <div className="tabs-content">
              {tabActiva === 'turno' && (
                <DespachoTurno
                  usuario={usuario}
                  turnoActivo={turnoActivo}
                  onTurnoAbierto={this.handleTurnoAbierto}
                  onTurnoCerrado={this.handleTurnoCerrado}
                  onError={this.handleError}
                />
              )}

              {tabActiva === 'despachos' && (
                <div className="tab-panel">
                  <h2>Listado de Despachos del Turno</h2>
                  <p>Contenido de despachos - Próximamente</p>
                </div>
              )}

              {tabActiva === 'reportes' && (
                <div className="tab-panel">
                  <h2>Reportes del Turno</h2>
                  <p>Reportes y auditoría - Próximamente</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default DespachoInicio;
