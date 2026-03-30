import React, { useState, useEffect } from 'react';
import ReactTable from 'react-table';
import 'react-table/react-table.css';
import matchSorter from 'match-sorter';
import '../styles/Despacho.css';

/**
 * ListaDespachos
 * Componente para listar despachos de un turno
 * Patrón: Componente funcional con Hooks y ReactTable
 * Estilos: Estándar del proyecto (abed__table)
 */
const ListaDespachos = ({ turnoActivo, onDespachoSeleccionado }) => {
  const [despachos, setDespachos] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  // Cargar despachos al montar o cuando cambia el turno
  useEffect(() => {
    if (turnoActivo && turnoActivo.IdTurnoDespacho) {
      cargarDespachosPorTurno();
    }
  }, [turnoActivo?.IdTurnoDespacho]);

  const cargarDespachosPorTurno = async () => {
    if (!turnoActivo || !turnoActivo.IdTurnoDespacho) {
      setError('Turno no especificado');
      return;
    }

    setCargando(true);
    setError(null);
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
        setDespachos(Array.isArray(data.despachos) ? data.despachos : []);
      } else {
        setError(data.message || 'Error al cargar despachos');
        setDespachos([]);
      }
    } catch (err) {
      setError(err.message);
      setDespachos([]);
    } finally {
      setCargando(false);
    }
  };

  // Helper para crear columnas simples
  const simpleColumn = (key, title = key) => ({
    Header: title,
    accessor: key,
    filterMethod: (filter, rows) =>
      matchSorter(rows, filter.value, { keys: [key] }),
    filterAll: true,
    style: { alignSelf: 'center', paddingInline: '20px' }
  });

  // Columnas de la tabla
  const columns = [
    simpleColumn('IdDespacho', 'ID'),
    simpleColumn('NumeroComprobante', 'Comprobante'),
    simpleColumn('NombreCliente', 'Cliente'),
    simpleColumn('TipoOrigen', 'Origen'),
    {
      Header: 'Total',
      accessor: 'Total',
      filterMethod: (filter, rows) =>
        matchSorter(rows, filter.value, { keys: ['Total'] }),
      filterAll: true,
      Cell: props => `S/ ${parseFloat(props.value || 0).toFixed(2)}`,
      style: { alignSelf: 'center', paddingInline: '20px', textAlign: 'right' }
    },
    {
      Header: 'Estado',
      accessor: 'Estado',
      filterMethod: (filter, rows) =>
        matchSorter(rows, filter.value, { keys: ['Estado'] }),
      filterAll: true,
      Cell: props => (
        <span className={`despacho-estado-badge estado-${props.value.toLowerCase()}`}>
          {props.value}
        </span>
      ),
      style: { alignSelf: 'center', paddingInline: '20px' }
    },
    {
      Header: 'Fecha',
      accessor: 'FechaRegistro',
      width: 180,
      Cell: props => new Date(props.value).toLocaleDateString('es-PE'),
      style: { alignSelf: 'center', paddingInline: '20px' }
    },
    {
      Header: 'Acciones',
      filterable: false,
      sortable: false,
      width: 100,
      Cell: props => (
        <div style={{ textAlign: 'center' }}>
          <button
            className="btn-despacho-ver"
            onClick={() => onDespachoSeleccionado && onDespachoSeleccionado(props.original)}
            title="Ver detalle"
          >
            <i className="fas fa-eye"></i>
          </button>
        </div>
      ),
      style: { alignSelf: 'center', paddingInline: '20px' }
    }
  ];

  if (error) {
    return (
      <div className="despacho-error-container">
        <div className="despacho-alert alert-error">
          <strong>Error:</strong> {error}
        </div>
        <button className="btn-despacho-reintentar" onClick={cargarDespachosPorTurno}>
          Reintentar
        </button>
      </div>
    );
  }

  if (cargando && despachos.length === 0) {
    return <div className="despacho-loading">Cargando despachos...</div>;
  }

  return (
    <div className="despacho-lista-container">
      <div className="despacho-lista-header">
        <h2>
          <i className="fas fa-boxes"></i> Despachos del Turno
        </h2>
        <div className="despacho-lista-actions">
          <span className="despacho-contador">
            {despachos.length} despacho(s)
          </span>
          <button
            className={`btn-despacho-recargar ${cargando ? 'loading' : ''}`}
            onClick={cargarDespachosPorTurno}
            disabled={cargando}
          >
            <i className={`fas ${cargando ? 'fa-spinner fa-spin' : 'fa-redo'}`}></i>
            {cargando ? 'Cargando...' : 'Recargar'}
          </button>
        </div>
      </div>

      {despachos.length === 0 ? (
        <div className="despacho-empty-state">
          <i className="fas fa-inbox"></i>
          <p>No hay despachos en este turno</p>
        </div>
      ) : (
        <div className="despacho-tabla-wrapper">
          <ReactTable
            data={despachos}
            columns={columns}
            filterable
            className="abed__table"
            defaultPageSize={10}
            pageSizeOptions={[5, 10, 20, 50]}
            previousText="Anterior"
            nextText="Siguiente"
            loadingText="Cargando..."
            noDataText="Sin datos"
            pageText="Página"
            rowsText="filas"
            ofText="de"
          />
        </div>
      )}
    </div>
  );
};

export default ListaDespachos;
