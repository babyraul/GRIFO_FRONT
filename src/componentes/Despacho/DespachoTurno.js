import React from 'react';
import '../styles/Despacho.css';

/**
 * Componente principal del módulo Despacho
 * Gestiona apertura/cierre de turnos y acceso a despachos
 */
class DespachoTurno extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      turnoActivo: null,
      despachos: [],
      cargando: false,
      error: null,
      exito: null,
      modalAbrirTurno: false,
      observacionTurno: '',
      filtroEstado: null
    };
  }

  componentDidMount() {
    this.cargarTurnoActivo();
  }

  /**
   * Carga el turno activo del usuario
   */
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
        // Cargar despachos si hay turno activo
        this.cargarDespachos(data.turno.IdTurnoDespacho);
      } else {
        this.setState({ 
          turnoActivo: null,
          cargando: false
        });
      }
    } catch (err) {
      console.error('Error al cargar turno activo:', err);
      this.setState({ 
        turnoActivo: null,
        cargando: false
      });
    }
  }

  /**
   * Carga los despachos del turno
   */
  cargarDespachos = async (idTurno, estado = null) => {
    this.setState({ cargando: true });
    try {
      let url = `/api/despacho/listar/${idTurno}`;
      if (estado) {
        url += `?estado=${estado}`;
      }
      
      const response = await fetch(url);
      const data = await response.json();
      
      this.setState({ 
        despachos: Array.isArray(data) ? data : [],
        error: null 
      });
    } catch (err) {
      this.setState({ 
        error: err.message,
        despachos: [] 
      });
    } finally {
      this.setState({ cargando: false });
    }
  }

  /**
   * Abre un nuevo turno
   */
  handleAbrirTurno = async () => {
    const { observacionTurno } = this.state;

    this.setState({ cargando: true });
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
        this.setState({
          turnoActivo: data.turno,
          modalAbrirTurno: false,
          observacionTurno: '',
          exito: 'Turno abierto exitosamente',
          error: null
        });
        // Auto-limpiar mensaje de éxito después de 3 segundos
        setTimeout(() => this.setState({ exito: null }), 3000);
        // Notificar al componente padre
        if (this.props.onTurnoAbierto) {
          this.props.onTurnoAbierto(data.turno);
        }
      } else {
        this.setState({ 
          error: data.message || 'Error al abrir turno' 
        });
      }
    } catch (err) {
      this.setState({ error: err.message });
    } finally {
      this.setState({ cargando: false });
    }
  }

  /**
   * Cierra el turno activo
   */
  handleCerrarTurno = async () => {
    const { turnoActivo } = this.state;

    if (!turnoActivo || !turnoActivo.IdTurnoDespacho) {
      this.setState({ error: 'Turno no válido' });
      return;
    }

    if (!window.confirm('¿Está seguro de que desea cerrar este turno?')) {
      return;
    }

    this.setState({ cargando: true });
    try {
      const response = await fetch(`/api/despacho/turno/cerrar/${turnoActivo.IdTurnoDespacho}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });

      const data = await response.json();
      
      if (data.success === true && data.turno) {
        this.setState({
          turnoActivo: null,
          despachos: [],
          exito: 'Turno cerrado exitosamente',
          error: null
        });
        setTimeout(() => this.setState({ exito: null }), 3000);
        // Notificar al componente padre
        if (this.props.onTurnoCerrado) {
          this.props.onTurnoCerrado();
        }
      } else {
        this.setState({ 
          error: data.message || 'Error al cerrar turno' 
        });
      }
    } catch (err) {
      this.setState({ error: err.message });
    } finally {
      this.setState({ cargando: false });
    }
  }

  /**
   * Cambia el filtro de estado
   */
  handleFiltroEstado = (estado) => {
    const { turnoActivo, filtroEstado } = this.state;
    const nuevoFiltro = filtroEstado === estado ? null : estado;
    
    this.setState({ filtroEstado: nuevoFiltro });
    
    if (turnoActivo) {
      this.cargarDespachos(turnoActivo.IdTurnoDespacho, nuevoFiltro);
    }
  }

  /**
   * Limpia mensajes de error
   */
  limpiarError = () => {
    this.setState({ error: null });
  }

  render() {
    const { 
      turnoActivo, 
      despachos, 
      cargando, 
      error, 
      exito,
      modalAbrirTurno, 
      observacionTurno,
      filtroEstado 
    } = this.state;

    return (
      <div className="container-fluid despacho-inicio mt-4">
        {/* Mensajes */}
        {error && (
          <div className="alert alert-danger alert-dismissible fade show" role="alert">
            {error}
            <button 
              type="button" 
              className="close" 
              onClick={this.limpiarError}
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
          <div className="col-md-12">
            <h1 className="page-title">
              <i className="fas fa-truck"></i> Gestión de Despacho
            </h1>
          </div>
        </div>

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
                        onClick={this.handleCerrarTurno}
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
                    onClick={() => this.setState({ modalAbrirTurno: true })}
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
                      onClick={() => this.handleFiltroEstado(null)}
                    >
                      Todos ({despachos.length})
                    </button>
                    <button 
                      type="button"
                      className={`btn btn-sm ${filtroEstado === 'PENDIENTE' ? 'btn-warning' : 'btn-outline-warning'}`}
                      onClick={() => this.handleFiltroEstado('PENDIENTE')}
                    >
                      Pendientes
                    </button>
                    <button 
                      type="button"
                      className={`btn btn-sm ${filtroEstado === 'EN_PROCESO' ? 'btn-info' : 'btn-outline-info'}`}
                      onClick={() => this.handleFiltroEstado('EN_PROCESO')}
                    >
                      En Proceso
                    </button>
                    <button 
                      type="button"
                      className={`btn btn-sm ${filtroEstado === 'DESPACHADO' ? 'btn-success' : 'btn-outline-success'}`}
                      onClick={() => this.handleFiltroEstado('DESPACHADO')}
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
                                <span className="badge badge-light">{despacho.CantidadProductos}</span>
                              </td>
                              <td>
                                <span className={`badge ${this.getEstadoBadgeClass(despacho.Estado)}`}>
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
                    onClick={() => this.setState({ modalAbrirTurno: false })}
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
                      onChange={(e) => this.setState({ observacionTurno: e.target.value })}
                      placeholder="Ingrese observaciones sobre el turno"
                      maxLength="500"
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button 
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => this.setState({ modalAbrirTurno: false })}
                  >
                    Cancelar
                  </button>
                  <button 
                    type="button"
                    className="btn btn-success"
                    onClick={this.handleAbrirTurno}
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

export default DespachoTurno;
