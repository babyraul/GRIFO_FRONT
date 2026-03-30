import React, { useState, useEffect } from 'react';
import '../styles/Despacho.css';

/**
 * DespachoTurno
 * Componente para gestionar apertura/cierre de turnos y acceso a despachos
 * Patrón: Componente funcional con Hooks
 */
const DespachoTurno = ({ usuario, turnoActivo: turnoActivoProp, onTurnoAbierto, onTurnoCerrado, onError }) => {
  const [turnoActivo, setTurnoActivo] = useState(turnoActivoProp || null);
  const [despachos, setDespachos] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);
  const [exito, setExito] = useState(null);
  const [modalAbrirTurno, setModalAbrirTurno] = useState(false);
  const [observacionTurno, setObservacionTurno] = useState('');
  const [filtroEstado, setFiltroEstado] = useState(null);

  useEffect(() => {
    if (!turnoActivoProp) {
      cargarTurnoActivo();
    } else {
      setTurnoActivo(turnoActivoProp);
      cargarDespachos(turnoActivoProp.IdTurnoDespacho);
    }
  }, [turnoActivoProp]);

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
        cargarDespachos(data.turno.IdTurnoDespacho);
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

  const cargarDespachos = async (idTurno, estado = null) => {
    setCargando(true);
    try {
      let url = `/api/despacho/listar/${idTurno}`;
      if (estado) {
        url += `?estado=${estado}`;
      }
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.success && Array.isArray(data.despachos)) {
        setDespachos(data.despachos);
        setError(null);
      } else {
        setDespachos([]);
      }
    } catch (err) {
      setError(err.message);
      setDespachos([]);
    } finally {
      setCargando(false);
    }
  };

  const handleAbrirTurno = async () => {
    setCargando(true);
    try {
      const response = await fetch('/api/despacho/turno/abrir', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          observacion: observacionTurno
        })
      });

      const data = await response.json();
      
      if (data.success === true && data.turno) {
        setTurnoActivo(data.turno);
        setModalAbrirTurno(false);
        setObservacionTurno('');
        setExito('Turno abierto exitosamente');
        setError(null);
        setTimeout(() => setExito(null), 3000);
        if (onTurnoAbierto) {
          onTurnoAbierto(data.turno);
        }
      } else {
        setError(data.message || 'Error al abrir turno');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  const handleCerrarTurno = async () => {
    if (!turnoActivo || !turnoActivo.IdTurnoDespacho) {
      setError('Turno no válido');
      return;
    }

    if (!window.confirm('¿Está seguro de que desea cerrar este turno?')) {
      return;
    }

    setCargando(true);
    try {
      const response = await fetch(`/api/despacho/turno/cerrar/${turnoActivo.IdTurnoDespacho}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });

      const data = await response.json();
      
      if (data.success === true) {
        setTurnoActivo(null);
        setDespachos([]);
        setExito('Turno cerrado exitosamente');
        setError(null);
        setTimeout(() => setExito(null), 3000);
        if (onTurnoCerrado) {
          onTurnoCerrado();
        }
      } else {
        setError(data.message || 'Error al cerrar turno');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  const handleFiltroEstado = (estado) => {
    const nuevoFiltro = filtroEstado === estado ? null : estado;
    setFiltroEstado(nuevoFiltro);
    
    if (turnoActivo) {
      cargarDespachos(turnoActivo.IdTurnoDespacho, nuevoFiltro);
    }
  };

  const getEstadoBadgeClass = (estado) => {
    const clases = {
      'PENDIENTE': 'badge-warning',
      'EN_PROCESO': 'badge-info',
      'DESPACHADO': 'badge-success',
      'ANULADO': 'badge-danger'
    };
    return clases[estado] || 'badge-secondary';
  };

    return (
      <div className="container-fluid despacho-inicio mt-4">
      {/* Mensajes */}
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

        {/* Sección principal */}
        <div className="row mb-4">
          {/* Panel izquierdo: Información del turno */}
          <div className="col-md-8">
            {turnoActivo ? (
              <div className="card card-turno-activo">
                <div className="card-body">
                  <div className="row align-items-center">
                    <div className="col-md-8">
                      <h5 className="card-title">Turno Activo</h5>
                      <p className="mb-1">
                        <strong>Apertura:</strong> {new Date(turnoActivo.FechaApertura).toLocaleString()}
                      </p>
                      {turnoActivo.Observacion && (
                        <p className="mb-0 text-muted">
                          <small>{turnoActivo.Observacion}</small>
                        </p>
                      )}
                    </div>
                    <div className="col-md-4 text-right">
                      <button 
                        className="btn btn-danger btn-sm"
                        onClick={handleCerrarTurno}
                        disabled={cargando}
                      >
                        Cerrar Turno
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="card">
                <div className="card-body text-center">
                  <p className="text-muted mb-3">No hay turno activo. Abre uno para comenzar a despachar.</p>
                  <button 
                    className="btn btn-success btn-lg"
                    onClick={() => setModalAbrirTurno(true)}
                    disabled={cargando}
                  >
                    + Abrir Turno
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Opciones si hay turno activo */}
        {turnoActivo && (
          <div className="row mb-4">
            <div className="col-md-12">
              <div className="card">
                <div className="card-header">
                  <h5 className="mb-0">Despachos del Turno</h5>
                </div>
                <div className="card-body">
                  {/* Filtros */}
                  <div className="btn-group mb-3" role="group">
                    <button 
                      type="button"
                      className={`btn btn-sm ${filtroEstado === null ? 'btn-primary' : 'btn-outline-primary'}`}
                      onClick={() => handleFiltroEstado(null)}
                    >
                      Todos ({despachos.length})
                    </button>
                    <button 
                      type="button"
                      className={`btn btn-sm ${filtroEstado === 'PENDIENTE' ? 'btn-warning' : 'btn-outline-warning'}`}
                      onClick={() => handleFiltroEstado('PENDIENTE')}
                    >
                      Pendientes
                    </button>
                    <button 
                      type="button"
                      className={`btn btn-sm ${filtroEstado === 'EN_PROCESO' ? 'btn-info' : 'btn-outline-info'}`}
                      onClick={() => handleFiltroEstado('EN_PROCESO')}
                    >
                      En Proceso
                    </button>
                    <button 
                      type="button"
                      className={`btn btn-sm ${filtroEstado === 'DESPACHADO' ? 'btn-success' : 'btn-outline-success'}`}
                      onClick={() => handleFiltroEstado('DESPACHADO')}
                    >
                      Despachados
                    </button>
                  </div>

                  {/* Tabla de despachos */}
                  {cargando ? (
                    <div className="alert alert-info">Cargando despachos...</div>
                  ) : despachos.length === 0 ? (
                    <div className="alert alert-info">No hay despachos para mostrar</div>
                  ) : (
                    <div className="table-responsive">
                      <table className="table table-hover tabla-despachos">
                        <thead className="thead-dark">
                          <tr>
                            <th>#</th>
                            <th>Tipo</th>
                            <th>Cliente</th>
                            <th>Comprobante</th>
                            <th className="text-right">Total</th>
                            <th className="text-center">Productos</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                          </tr>
                        </thead>
                        <tbody>
                          {despachos.map((despacho) => (
                            <tr key={despacho.IdDespacho}>
                              <td className="font-weight-bold">{despacho.IdDespacho}</td>
                              <td>
                                <span className={`badge ${despacho.TipoOrigen === 'REGISTRO_VENTA' ? 'badge-primary' : 'badge-secondary'}`}>
                                  {despacho.TipoOrigen === 'REGISTRO_VENTA' ? 'Factura' : 'Vale'}
                                </span>
                              </td>
                              <td>{despacho.Cliente}</td>
                              <td className="text-monospace">{despacho.NumComprobante}</td>
                              <td className="text-right font-weight-bold">S/. {parseFloat(despacho.Total).toFixed(2)}</td>
                              <td className="text-center">
                                <span className="badge badge-light">{despacho.TotalProductosDespachados}</span>
                              </td>
                              <td>
                                <span className={`badge ${getEstadoBadgeClass(despacho.Estado)}`}>
                                  {despacho.Estado}
                                </span>
                              </td>
                              <td>
                                <a 
                                  href={`/despacho/detalle/${despacho.IdDespacho}`}
                                  className="btn btn-sm btn-info"
                                >
                                  <i className="fas fa-eye"></i> Ver
                                </a>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

      {/* Modal para abrir turno */}
      {modalAbrirTurno && (
        <div className="modal fade show" style={{ display: 'block' }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Abrir Turno de Despacho</h5>
                <button 
                  type="button"
                  className="close"
                  onClick={() => setModalAbrirTurno(false)}
                >
                  <span>&times;</span>
                </button>
              </div>
              <div className="modal-body">
                <div className="form-group">
                  <label htmlFor="observacionTurno">Observación (Opcional)</label>
                  <textarea
                    id="observacionTurno"
                    className="form-control"
                    rows="3"
                    value={observacionTurno}
                    onChange={(e) => setObservacionTurno(e.target.value)}
                    placeholder="Ingrese observaciones sobre el turno"
                    maxLength="500"
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button 
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setModalAbrirTurno(false)}
                >
                  Cancelar
                </button>
                <button 
                  type="button"
                  className="btn btn-success"
                  onClick={handleAbrirTurno}
                  disabled={cargando}
                >
                  {cargando ? 'Abriendo...' : 'Abrir Turno'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Backdrop para modal */}
      {modalAbrirTurno && <div className="modal-backdrop fade show"></div>}
    </div>
  );
};

export default DespachoTurno;
