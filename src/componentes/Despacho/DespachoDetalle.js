import React, { useState, useEffect } from 'react';
import '../styles/Despacho.css';

/**
 * DespachoDetalle
 * Componente para mostrar el detalle de un despacho
 * Patrón: Componente funcional con Hooks
 */
const DespachoDetalle = ({ match }) => {
  const [despacho, setDespacho] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);
  const [exito, setExito] = useState(null);
  const [modalCambiarEstado, setModalCambiarEstado] = useState(false);
  const [nuevoEstado, setNuevoEstado] = useState('');
  const [observacionCambio, setObservacionCambio] = useState('');
  const { idDespacho } = match.params;

  useEffect(() => {
    cargarDetalle(idDespacho);
  }, [idDespacho]);

  const cargarDetalle = async (idDespacho) => {
    setCargando(true);
    try {
      const response = await fetch(`/api/despacho/detalle/${idDespacho}`);
      const data = await response.json();
      
      if (data.success === true && data.despacho) {
        setDespacho(data.despacho);
        setError(null);
      } else {
        setError(data.message || 'No se encontró el despacho');
        setDespacho(null);
      }
    } catch (err) {
      setError(err.message);
      setDespacho(null);
    } finally {
      setCargando(false);
    }
  };

  const handleCambiarEstado = async () => {
    if (!nuevoEstado) {
      alert('Seleccione un nuevo estado');
      return;
    }

    setCargando(true);
    try {
      const response = await fetch(`/api/despacho/${idDespacho}/estado`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nuevoEstado: nuevoEstado,
          observacion: observacionCambio
        })
      });

      const data = await response.json();
      
      if (data.success === true) {
        cargarDetalle(idDespacho);
        setModalCambiarEstado(false);
        setNuevoEstado('');
        setObservacionCambio('');
        setExito('Estado actualizado exitosamente');
        setTimeout(() => setExito(null), 3000);
      } else {
        setError(data.message || 'Error al cambiar estado');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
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

  if (cargando && !despacho) {
    return (
      <div className="container-fluid mt-4">
        <div className="despacho-loading">Cargando despacho...</div>
      </div>
    );
  }

  if (!despacho || !despacho.despachoInfo) {
    return (
      <div className="container-fluid mt-4">
        <div className="despacho-alert alert-error">
          {error || 'No se encontró el despacho'}
        </div>
        <a href="/despacho" className="btn btn-secondary">Volver</a>
      </div>
    );
  }

  const { despachoInfo, productosDespachados = [], productosPendientes = [], auditoria = [] } = despacho;
  const puedeEditar = despachoInfo.Estado !== 'ANULADO';

  return (
    <div className="container-fluid detalle-despacho mt-4">
      {error && (
        <div className="despacho-alert alert-error" style={{ marginBottom: '1rem' }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {exito && (
        <div className="despacho-alert alert-success" style={{ marginBottom: '1rem' }}>
          {exito}
        </div>
      )}

      {/* Encabezado */}
      <div className="row mb-4">
        <div className="col-md-8">
          <h2>
            <i className="fas fa-box-open"></i> Detalle del Despacho #{idDespacho}
          </h2>
        </div>
        <div className="col-md-4 text-right">
          <span className={`badge ${getEstadoBadgeClass(despachoInfo.Estado)} badge-lg`}>
            {despachoInfo.Estado}
          </span>
        </div>
      </div>

      {/* Sección 1: Información del Despacho */}
      <div className="row mb-4">
        <div className="col-md-12">
          <div className="card">
            <div className="card-header bg-light">
              <h5 className="mb-0">
                <i className="fas fa-info-circle"></i> Información del Despacho
              </h5>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-3">
                  <p className="mb-1"><strong>Tipo:</strong></p>
                  <p className="text-muted">
                    {despachoInfo.TipoOrigen === 'REGISTRO_VENTA' ? 'Factura/Boleta' : 'Vale'}
                  </p>
                </div>
                <div className="col-md-3">
                  <p className="mb-1"><strong>Comprobante:</strong></p>
                  <p className="text-monospace font-weight-bold">{despachoInfo.NumeroComprobante}</p>
                </div>
                <div className="col-md-3">
                  <p className="mb-1"><strong>Cliente:</strong></p>
                  <p className="text-muted">{despachoInfo.NombreCliente || '-'}</p>
                </div>
                <div className="col-md-3">
                  <p className="mb-1"><strong>Fecha:</strong></p>
                  <p className="text-muted">{new Date(despachoInfo.FechaRegistro).toLocaleString()}</p>
                </div>
              </div>
              <hr />
              <div className="row">
                <div className="col-md-3">
                  <p className="mb-1"><strong>Total:</strong></p>
                  <p className="h5 text-primary">S/. {parseFloat(despachoInfo.Total).toFixed(2)}</p>
                </div>
                <div className="col-md-9">
                  <p className="mb-1"><strong>Observaciones:</strong></p>
                  <p className="text-muted">{despachoInfo.Observacion || 'Sin observaciones'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sección 2: Productos Despachados */}
      {productosDespachados.length > 0 && (
        <div className="row mb-4">
          <div className="col-md-12">
            <div className="card">
              <div className="card-header bg-light">
                <h5 className="mb-0">
                  <i className="fas fa-check-circle"></i> Productos Despachados ({productosDespachados.length})
                </h5>
              </div>
              <div className="table-responsive">
                <table className="table table-sm mb-0 tabla-productos">
                  <thead className="thead-light">
                    <tr>
                      <th>Producto</th>
                      <th className="text-right">Solicitada</th>
                      <th className="text-right">Despachada</th>
                      <th className="text-right">Precio</th>
                      <th className="text-right">Total</th>
                      <th>Observación</th>
                    </tr>
                  </thead>
                  <tbody>
                    {productosDespachados.map((prod, idx) => (
                      <tr key={idx}>
                        <td>{prod.ProductoDescripcion}</td>
                        <td className="text-right">{prod.CantidadSolicitada}</td>
                        <td className="text-right">{prod.CantidadDespachada}</td>
                        <td className="text-right">S/. {parseFloat(prod.PrecioVenta).toFixed(2)}</td>
                        <td className="text-right">S/. {(prod.CantidadDespachada * prod.PrecioVenta).toFixed(2)}</td>
                        <td><small>{prod.Observacion || '-'}</small></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sección 3: Productos Pendientes */}
      {productosPendientes.length > 0 && (
        <div className="row mb-4">
          <div className="col-md-12">
            <div className="card">
              <div className="card-header bg-light">
                <h5 className="mb-0">
                  <i className="fas fa-hourglass-half"></i> Productos Pendientes ({productosPendientes.length})
                </h5>
              </div>
              <div className="table-responsive">
                <table className="table table-sm mb-0 tabla-productos">
                  <thead className="thead-light">
                    <tr>
                      <th>Producto</th>
                      <th className="text-right">Solicitada</th>
                      <th className="text-right">Pendiente</th>
                      <th className="text-right">Precio</th>
                      <th>Observación</th>
                    </tr>
                  </thead>
                  <tbody>
                    {productosPendientes.map((prod, idx) => (
                      <tr key={idx}>
                        <td>{prod.ProductoDescripcion}</td>
                        <td className="text-right">{prod.CantidadSolicitada}</td>
                        <td className="text-right">{prod.CantidadPendiente}</td>
                        <td className="text-right">S/. {parseFloat(prod.PrecioVenta).toFixed(2)}</td>
                        <td><small>{prod.Observacion || '-'}</small></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sección 4: Auditoría */}
      {auditoria.length > 0 && (
        <div className="row mb-4">
          <div className="col-md-12">
            <div className="card">
              <div className="card-header bg-light">
                <h5 className="mb-0">
                  <i className="fas fa-history"></i> Historial de Cambios
                </h5>
              </div>
              <div className="card-body">
                <div className="timeline">
                  {auditoria.map((evento, idx) => (
                    <div key={idx} className="timeline-item">
                      <div className="timeline-marker">
                        <div className="timeline-dot"></div>
                      </div>
                      <div className="timeline-content">
                        <div className="timeline-header">
                          <span className="timeline-date">
                            {new Date(evento.FechaCambio).toLocaleString()}
                          </span>
                          <span className="timeline-user">
                            <strong>{evento.Usuario}</strong>
                          </span>
                        </div>
                        <p className="timeline-description">
                          <span className="badge badge-light">{evento.EstadoAnterior}</span>
                          <span className="mx-2">→</span>
                          <span className="badge badge-dark">{evento.EstadoNuevo}</span>
                        </p>
                        {evento.Observacion && (
                          <p className="timeline-observation">
                            <small><em>"{evento.Observacion}"</em></small>
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Botones de acción */}
      <div className="row mb-4">
        <div className="col-md-12">
          <a href="/despacho" className="btn btn-secondary">
            <i className="fas fa-arrow-left"></i> Volver
          </a>
          {puedeEditar && (
            <button 
              className="btn btn-primary ml-2"
              onClick={() => setModalCambiarEstado(true)}
            >
              <i className="fas fa-arrow-right"></i> Cambiar Estado
            </button>
          )}
        </div>
      </div>

      {/* Modal para cambiar estado */}
      {modalCambiarEstado && (
        <div className="modal fade show" style={{ display: 'block' }} tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Cambiar Estado del Despacho</h5>
                <button 
                  type="button"
                  className="close"
                  onClick={() => setModalCambiarEstado(false)}
                >
                  <span>&times;</span>
                </button>
              </div>
              <div className="modal-body">
                <div className="form-group">
                  <label htmlFor="nuevoEstado">Nuevo Estado</label>
                  <select
                    id="nuevoEstado"
                    className="form-control"
                    value={nuevoEstado}
                    onChange={(e) => setNuevoEstado(e.target.value)}
                  >
                    <option value="">-- Seleccione un estado --</option>
                    {despachoInfo.Estado === 'PENDIENTE' && (
                      <option value="EN_PROCESO">En Proceso</option>
                    )}
                    {despachoInfo.Estado === 'EN_PROCESO' && (
                      <>
                        <option value="COMPLETADO">Completado</option>
                        <option value="PENDIENTE">Volver a Pendiente</option>
                      </>
                    )}
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="observacionCambio">Observación (Opcional)</label>
                  <textarea
                    id="observacionCambio"
                    className="form-control"
                    rows="3"
                    value={observacionCambio}
                    onChange={(e) => setObservacionCambio(e.target.value)}
                    placeholder="Ingrese observaciones sobre el cambio"
                    maxLength="500"
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button 
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setModalCambiarEstado(false)}
                >
                  Cancelar
                </button>
                <button 
                  type="button"
                  className="btn btn-primary"
                  onClick={handleCambiarEstado}
                  disabled={cargando || !nuevoEstado}
                >
                  {cargando ? 'Cambiando...' : 'Cambiar Estado'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Backdrop para modal */}
      {modalCambiarEstado && <div className="modal-backdrop fade show"></div>}
    </div>
  );
};

export default DespachoDetalle;
