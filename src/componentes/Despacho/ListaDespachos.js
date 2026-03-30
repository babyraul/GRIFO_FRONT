import React from 'react';
import '../styles/Despacho.css';

/**
 * ListaDespachos
 * Componente para listar despachos de un turno en tabla
 * Patrón: React.Component con estado local, tabla inline sin componentes separados
 */
class ListaDespachos extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      despachos: [],
      cargando: false,
      error: null,
      filtroEstado: 'TODOS', // TODOS | PENDIENTE | EN_PROCESO | COMPLETADO | CANCELADO
      ordenPor: 'IdDespacho',
      ascendente: false
    };
  }

  componentDidMount() {
    if (this.props.turnoActivo && this.props.turnoActivo.IdTurno) {
      this.cargarDespachosPorTurno();
    }
  }

  componentDidUpdate(prevProps) {
    if (
      this.props.turnoActivo &&
      prevProps.turnoActivo &&
      prevProps.turnoActivo.IdTurnoDespacho !== this.props.turnoActivo.IdTurnoDespacho
    ) {
      this.cargarDespachosPorTurno();
    }
  }

  cargarDespachosPorTurno = async () => {
    const { turnoActivo } = this.props;
    if (!turnoActivo || !turnoActivo.IdTurnoDespacho) {
      this.setState({ error: 'Turno no especificado' });
      return;
    }

    this.setState({ cargando: true, error: null });
    try {
      const response = await fetch(
        `/api/despacho/listar/${turnoActivo.IdTurnoDespacho}`,
        {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        }
      );

      const data = await response.json();

      if (data.success === true && data.despachos) {
        this.setState({
          despachos: Array.isArray(data.despachos) ? data.despachos : [],
          cargando: false
        });
      } else {
        this.setState({
          error: data.message || 'Error al cargar despachos',
          despachos: [],
          cargando: false
        });
      }
    } catch (err) {
      this.setState({
        error: err.message,
        despachos: [],
        cargando: false
      });
    }
  }

  handleFiltroEstado = (estado) => {
    this.setState({ filtroEstado: estado });
  }

  handleOrdenar = (campo) => {
    const { ordenPor, ascendente } = this.state;
    this.setState({
      ordenPor: campo,
      ascendente: ordenPor === campo ? !ascendente : false
    });
  }

  getDespachosFiltrados = () => {
    const { despachos, filtroEstado, ordenPor, ascendente } = this.state;

    // Filtrar
    let filtrados = despachos;
    if (filtroEstado !== 'TODOS') {
      filtrados = despachos.filter(d => d.Estado === filtroEstado);
    }

    // Ordenar
    filtrados.sort((a, b) => {
      let valA = a[ordenPor];
      let valB = b[ordenPor];

      if (typeof valA === 'string') {
        valA = valA.toLowerCase();
        valB = valB.toLowerCase();
      }

      return ascendente ? valA > valB ? 1 : -1 : valA < valB ? 1 : -1;
    });

    return filtrados;
  }

  getEstadoClase = (estado) => {
    switch (estado) {
      case 'PENDIENTE':
        return 'estado-pendiente';
      case 'EN_PROCESO':
        return 'estado-proceso';
      case 'COMPLETADO':
        return 'estado-completado';
      case 'CANCELADO':
        return 'estado-cancelado';
      default:
        return '';
    }
  }

  handleRowClick = (despacho) => {
    if (this.props.onDespachoSeleccionado) {
      this.props.onDespachoSeleccionado(despacho);
    }
  }

  render() {
    const { cargando, error, filtroEstado } = this.state;
    const despachosFiltrados = this.getDespachosFiltrados();
    const estados = ['TODOS', 'PENDIENTE', 'EN_PROCESO', 'COMPLETADO', 'CANCELADO'];

    return (
      <div className="lista-despachos-container">
        <div className="lista-header">
          <h2>Despachos del Turno</h2>
          <button
            className="btn-recargar"
            onClick={this.cargarDespachosPorTurno}
            disabled={cargando}
          >
            {cargando ? 'Cargando...' : 'Recargar'}
          </button>
        </div>

        {error && (
          <div className="despacho-alert alert-error">
            <strong>Error:</strong> {error}
          </div>
        )}

        <div className="lista-filtros">
          <div className="filtro-grupo">
            <label>Estado:</label>
            <div className="botones-filtro">
              {estados.map(estado => (
                <button
                  key={estado}
                  className={`filtro-btn ${filtroEstado === estado ? 'active' : ''}`}
                  onClick={() => this.handleFiltroEstado(estado)}
                >
                  {estado}
                </button>
              ))}
            </div>
          </div>
          <div className="contador">
            <span>{despachosFiltrados.length} despacho(s)</span>
          </div>
        </div>

        {cargando ? (
          <div className="despacho-loading">Cargando despachos...</div>
        ) : despachosFiltrados.length === 0 ? (
          <div className="despacho-empty">
            No hay despachos {filtroEstado !== 'TODOS' ? `con estado ${filtroEstado}` : ''}
          </div>
        ) : (
          <div className="lista-tabla-container">
            <table className="lista-tabla">
              <thead>
                <tr>
                  <th onClick={() => this.handleOrdenar('IdDespacho')}>
                    ID {this.state.ordenPor === 'IdDespacho' && (this.state.ascendente ? '▲' : '▼')}
                  </th>
                  <th onClick={() => this.handleOrdenar('NumeroDespacho')}>
                    Número {this.state.ordenPor === 'NumeroDespacho' && (this.state.ascendente ? '▲' : '▼')}
                  </th>
                  <th onClick={() => this.handleOrdenar('Referencia')}>
                    Referencia {this.state.ordenPor === 'Referencia' && (this.state.ascendente ? '▲' : '▼')}
                  </th>
                  <th onClick={() => this.handleOrdenar('CntProductos')}>
                    Productos {this.state.ordenPor === 'CntProductos' && (this.state.ascendente ? '▲' : '▼')}
                  </th>
                  <th onClick={() => this.handleOrdenar('Estado')}>
                    Estado {this.state.ordenPor === 'Estado' && (this.state.ascendente ? '▲' : '▼')}
                  </th>
                  <th onClick={() => this.handleOrdenar('FechaRegistro')}>
                    Fecha {this.state.ordenPor === 'FechaRegistro' && (this.state.ascendente ? '▲' : '▼')}
                  </th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {despachosFiltrados.map(despacho => (
                  <tr
                    key={despacho.IdDespacho}
                    className="lista-fila"
                    onClick={() => this.handleRowClick(despacho)}
                  >
                    <td>{despacho.IdDespacho}</td>
                    <td>{despacho.NumeroDespacho}</td>
                    <td>{despacho.Referencia || '-'}</td>
                    <td className="ta-center">{despacho.CntProductos || 0}</td>
                    <td>
                      <span className={`estado-badge ${this.getEstadoClase(despacho.Estado)}`}>
                        {despacho.Estado}
                      </span>
                    </td>
                    <td>
                      {new Date(despacho.FechaRegistro).toLocaleDateString()} {new Date(despacho.FechaRegistro).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </td>
                    <td className="acciones-celda">
                      <button
                        className="btn-pequeño btn-info"
                        onClick={(e) => {
                          e.stopPropagation();
                          this.handleRowClick(despacho);
                        }}
                      >
                        Ver
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }
}

export default ListaDespachos;
