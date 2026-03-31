import React, { useState, useEffect } from 'react';
import ReactTable from 'react-table';
import 'react-table/react-table.css';
import './Despacho.css';

/**
 * DespachoDetalle
 * Componente para mostrar productos pendientes de un despacho
 * Patrón: Componente funcional con Hooks
 */
const DespachoDetalle = ({ idDespacho }) => {
  const [productosPendientes, setProductosPendientes] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (idDespacho) {
      cargarProductosPendientes(idDespacho);
    }
  }, [idDespacho]);

  const cargarProductosPendientes = async (id) => {
    setCargando(true);
    setError(null);
    try {
      const response = await fetch(`/api/despacho/${id}/productos-pendientes`);
      const data = await response.json();

      if (data.success === true && Array.isArray(data.productosPendientes)) {
        setProductosPendientes(data.productosPendientes);
      } else {
        setProductosPendientes([]);
        setError(data.message || 'No se encontraron productos pendientes');
      }
    } catch (err) {
      setError(err.message);
      setProductosPendientes([]);
    } finally {
      setCargando(false);
    }
  };

  if (!idDespacho) {
    return (
      <div className="despacho-alert alert-error">
        ID de despacho no valido.
      </div>
    );
  }

  if (cargando) {
    return (
      <div className="despacho-loading">Cargando productos...</div>
    );
  }
  const columns = [
    {
      Header: 'Codigo',
      accessor: 'CodigoProducto',
      Cell: props => <span className="text-monospace">{props.value || '-'}</span>,
      sortable: false,
      filterable: false,
      width: 110
    },
    {
      Header: 'Producto',
      accessor: 'NombreProducto',
      Cell: props => `${props.value || '-'}${props.original && props.original.Presentacion ? ` (${props.original.Presentacion})` : ''}`,
    },
    { Header: 'Unidad', accessor: 'UnidadMedida', width: 100 },
    { Header: 'Lote', accessor: 'Lote', width: 120 },
    {
      Header: 'Cantidad',
      accessor: 'CantidadDespachada',
      Cell: props => <div className="text-right">{parseFloat(props.value || 0).toFixed(2)}</div>,
      width: 120
    }
  ];

  return (
    <div className="detalle-despacho">
      {error && (
        <div className="despacho-alert alert-error" style={{ marginBottom: '1rem' }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      <div className="card">
        <div className="card-header bg-light d-flex justify-content-between align-items-center">
          <h5 className="mb-0">
            <i className="fas fa-box-open"></i> Productos del Despacho #{idDespacho}
          </h5>
          <span className="badge badge-info">{productosPendientes.length} item(s)</span>
        </div>
        <div className="card-body p-0">
          {productosPendientes.length === 0 ? (
            <div className="despacho-loading" style={{ padding: '1.5rem' }}>
              No hay productos para mostrar.
            </div>
          ) : (
            <div className="table-responsive">
              <ReactTable
                data={productosPendientes}
                columns={columns}
                defaultPageSize={Math.min(10, productosPendientes.length)}
                className="-striped -highlight"
                showPageSizeOptions={false}
                minRows={1}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DespachoDetalle;
