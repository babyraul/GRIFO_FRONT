import React, { useState, useEffect } from 'react';
import DespachoTurno from './DespachoTurno';
import ListaDespachos from './ListaDespachos';
import '../styles/Despacho.css';

/**
 * DespachoInicio
 * Componente principal del módulo Despacho
 * Patrón: Componente funcional con Hooks
 */
const DespachoInicio = ({ usuario }) => {
  const [tabActiva, setTabActiva] = useState('turno');
  const [turnoActivo, setTurnoActivo] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);
  const [exito, setExito] = useState(null);

  useEffect(() => {
    cargarTurnoActivo();
  }, []);

  const cargarTurnoActivo = async () => {
    setCargando(true);
    try {
      const response = await fetch('/api/despacho/turno/activo', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });

      const data = await response.json();

      if (data.success === true && data.turno) {
        setTurnoActivo(data.turno);
      } else {
        setTurnoActivo(null);
      }
    } catch (err) {
      console.error('Error al cargar turno activo:', err);
      setTurnoActivo(null);
    } finally {
      setCargando(false);
    }
  };

  const handleTabChange = (tab) => {
    setTabActiva(tab);
  };

  const handleTurnoAbierto = (turnoNuevo) => {
    setTurnoActivo(turnoNuevo);
    setExito('Turno abierto correctamente');
    setTabActiva('despachos');
    setTimeout(() => setExito(null), 3000);
  };

  const handleTurnoCerrado = () => {
    setTurnoActivo(null);
    setExito('Turno cerrado correctamente');
    setTabActiva('turno');
    setTimeout(() => setExito(null), 3000);
  };

  const handleError = (error) => {
    setError(error);
    setTimeout(() => setError(null), 5000);
  };

  const handleDespachoSeleccionado = (despacho) => {
    // Aquí se puede navegar a detalle del despacho
    console.log('Despacho seleccionado:', despacho);
  };

  if (cargando) {
    return (
      <div className="despacho-container">
        <div className="despacho-loading">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="despacho-container">
      <div className="despacho-header">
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

      {!turnoActivo ? (
        // Sin turno: mostrar solo gestión de turnos
        <DespachoTurno
          usuario={usuario}
          onTurnoAbierto={handleTurnoAbierto}
          onError={handleError}
        />
      ) : (
        // Con turno: mostrar tabs
        <div className="despacho-tabs">
          <div className="tabs-header">
            <button
              className={`tab-button ${tabActiva === 'turno' ? 'active' : ''}`}
              onClick={() => handleTabChange('turno')}
            >
              <i className="fas fa-clock"></i> Gestión de Turno
            </button>
            <button
              className={`tab-button ${tabActiva === 'despachos' ? 'active' : ''}`}
              onClick={() => handleTabChange('despachos')}
            >
              <i className="fas fa-boxes"></i> Despachos
            </button>
            <button
              className={`tab-button ${tabActiva === 'reportes' ? 'active' : ''}`}
              onClick={() => handleTabChange('reportes')}
            >
              <i className="fas fa-chart-bar"></i> Reportes
            </button>
          </div>

          <div className="tabs-content">
            {tabActiva === 'turno' && (
              <DespachoTurno
                usuario={usuario}
                turnoActivo={turnoActivo}
                onTurnoAbierto={handleTurnoAbierto}
                onTurnoCerrado={handleTurnoCerrado}
                onError={handleError}
              />
            )}

            {tabActiva === 'despachos' && (
              <ListaDespachos
                turnoActivo={turnoActivo}
                onDespachoSeleccionado={handleDespachoSeleccionado}
              />
            )}

            {tabActiva === 'reportes' && (
              <div className="tab-panel">
                <div className="reportes-container">
                  <h2>
                    <i className="fas fa-chart-bar"></i> Reportes del Turno
                  </h2>
                  <p className="text-muted">Reportes y auditoría - Próximamente</p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DespachoInicio;
