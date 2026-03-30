import React from 'react';
import '../styles/Despacho.css';

/**
 * Componente para mostrar el detalle de un despacho
 */
class DespachoDetalle extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      despacho: null,
      cargando: false,
      error: null,
      exito: null,
      modalCambiarEstado: false,
      nuevoEstado: '',
      observacionCambio: ''
    };
  }

  componentDidMount() {
    const { idDespacho } = this.props.match.params;
    this.cargarDetalle(idDespacho);
  }

  /**
   * Carga el detalle del despacho
   */
  cargarDetalle = async (idDespacho) => {
    this.setState({ cargando: true });
    try {
      const response = await fetch(`/api/despacho/detalle/${idDespacho}`);
      const data = await response.json();
      
      if (data.success === true && data.despacho) {
        this.setState({ despacho: data.despacho, error: null });
      } else {
        this.setState({ 
          error: data.message || 'No se encontró el despacho',
          despacho: null 
        });
      }
    } catch (err) {
      this.setState({ 
        error: err.message,
        despacho: null 
      });
    } finally {
      this.setState({ cargando: false });
    }
  }

  /**
   * Cambia el estado del despacho
   * El usuario se obtiene del backend desde req.user
   */
  handleCambiarEstado = async () => {
    const { despacho, nuevoEstado, observacionCambio } = this.state;
    const { idDespacho } = this.props.match.params;

    if (!nuevoEstado) {
      alert('Seleccione un nuevo estado');
      return;
    }

    this.setState({ cargando: true });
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
      
      if (data.success === true && data.cambio) {
        // Recargar detalle
        this.cargarDetalle(idDespacho);
        this.setState({
          modalCambiarEstado: false,
          nuevoEstado: '',
          observacionCambio: '',
          exito: 'Estado actualizado exitosamente'
        });
        setTimeout(() => this.setState({ exito: null }), 3000);
      } else {
        this.setState({ error: data.message || 'Error al cambiar estado' });
      }
    } catch (err) {
      this.setState({ error: err.message });
    } finally {
      this.setState({ cargando: false });
    }
  }

  render() {
    const { despacho, cargando, error, exito, modalCambiarEstado, nuevoEstado, observacionCambio } = this.state;
    const { idDespacho } = this.props.match.params;

    if (cargando && !despacho) {
      return (
        <div className="container-fluid mt-4">
          <div className="alert alert-info">Cargando despacho...</div>
        </div>
      );
    }

    if (!despacho || !despacho.despachoInfo) {
      return (
        <div className="container-fluid mt-4">
          <div className="alert alert-danger">
            {error || 'No se encontró el despacho'}
          </div>
          <a href="/despacho" className="btn btn-secondary">Volver</a>
        </div>
      );
    }

    const { despachoInfo, productosDespachados = [], productosPendientes = [], auditoria = [] } = despacho;

    const puedeEditar = despachoInfo.Estado !== 'DESPACHADO' && despachoInfo.Estado !== 'ANULADO';

    return (
      <div className="container-fluid detalle-despacho mt-4">
        {error && (
          <div className="alert alert-danger alert-dismissible fade show" role="alert">
            {error}
            <button 
              type="button"
              className="close"
              onClick={() => this.setState({ error: null })}
            >
              <span>&times;</span>
            </button>
          </div>
        )}

        {exito && (
          <div className="alert alert-success alert-dismissible fade show" role="alert">
            {exito}
            <button 
              type="button"
              className="close"
              onClick={() => this.setState({ exito: null })}
            >
              <span>&times;</span>
            </button>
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
            <span className={`badge ${this.getEstadoBadgeClass(despachoInfo.Estado)} badge-lg`}>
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
                    <p className="text-monospace font-weight-bold">{despachoInfo.NumComprobanteSunat}</p>
                  </div>
                  <div className="col-md-3">
                    <p className="mb-1"><strong>Cliente:</strong></p>
                    <p className="text-muted">{despachoInfo.NombreCliente}</p>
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
                          <td>{prod.ProductoNombre}</td>
                          <td className="text-right">{prod.CantidadSolicitada} {prod.UnidadMedida}</td>
                          <td className="text-right">{prod.CantidadDespachada} {prod.UnidadMedida}</td>
                          <td className="text-right">S/. {parseFloat(prod.Precio).toFixed(2)}</td>
                          <td className="text-right">S/. {(prod.CantidadDespachada * prod.Precio).toFixed(2)}</td>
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
                          <td>{prod.ProductoNombre}</td>
                          <td className="text-right">{prod.CantidadSolicitada} {prod.UnidadMedida}</td>
                          <td className="text-right">{prod.CantidadSolicitada - prod.CantidadDespachada} {prod.UnidadMedida}</td>
                          <td className="text-right">S/. {parseFloat(prod.Precio).toFixed(2)}</td>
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
                              <strong>{evento.UsuarioNombre}</strong>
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
                onClick={() => this.setState({ modalCambiarEstado: true })}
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
                    onClick={() => this.setState({ modalCambiarEstado: false })}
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
                      onChange={(e) => this.setState({ nuevoEstado: e.target.value })}
                    >
                      <option value="">-- Seleccione un estado --</option>
                      {despachoInfo.Estado === 'PENDIENTE' && (
                        <option value="EN_PROCESO">En Proceso</option>
                      )}
                      {despachoInfo.Estado === 'EN_PROCESO' && (
                        <>
                          <option value="DESPACHADO">Despachado</option>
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
                      onChange={(e) => this.setState({ observacionCambio: e.target.value })}
                      placeholder="Ingrese observaciones sobre el cambio"
                      maxLength="500"
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button 
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => this.setState({ modalCambiarEstado: false })}
                  >
                    Cancelar
                  </button>
                  <button 
                    type="button"
                    className="btn btn-primary"
                    onClick={this.handleCambiarEstado}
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
  }

  /**
   * Retorna la clase CSS para el badge de estado
   */
  getEstadoBadgeClass = (estado) => {
    const clases = {
      'PENDIENTE': 'badge-warning',
      'EN_PROCESO': 'badge-info',
      'DESPACHADO': 'badge-success',
      'ANULADO': 'badge-danger'
    };
    return clases[estado] || 'badge-secondary';
  }
}

export default DespachoDetalle;
