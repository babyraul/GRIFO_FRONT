import React, { useState } from "react";

export function GastosSelector({ 
  options = [], 
  onSeleccionChange, 
  className = "",
}) {
  const [seleccionado, setSeleccionado] = useState(null);

  const opcionNula = { IdCompraExterna: null, nombre: "Sin información disponible", descripcion: null };
  
  const opcionesBase = options;
  const opcionesAUsar = [opcionNula, ...opcionesBase];

  const onChoose = (opcion) => {
    setSeleccionado(opcion.IdCompraExterna);
    onSeleccionChange && onSeleccionChange(opcion);
  };

  const estaSeleccionado = (opcionId) => {
    return seleccionado === opcionId;
  };

  return (
    <div className={`${className}`}>
      <div 
        className="list-group border"
        style={{ 
          height: opcionesAUsar.length < 5 ? opcionesAUsar.length * 60 + 'px' : '200px',
          overflowY: 'auto',
          borderRadius: '0.375rem',
          backgroundColor: '#fff'
        }}
      >
        {opcionesAUsar.map((opcion) => (
          <button
            key={opcion.IdCompraExterna}
            type="button"
            className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center ${
              estaSeleccionado(opcion.IdCompraExterna) ? 'active' : ''
            }`}
            onClick={() => onChoose(opcion)}
            style={{
              border: 'none',
              borderBottom: '1px solid #dee2e6',
              cursor: 'pointer',
            }}
          >
            {opcion.IdCompraExterna ? (
                <div className="d-flex flex-column align-items-start w-100">
                    <span className="font-weight-medium p-0 m-0">
                    Fecha: {opcion.FechaMovimiento} | Nro. Documento: {opcion.NroDocumentoSunat} | Total: S/ {opcion.Total} | Glosa: {opcion.Glosa}
                    </span>
                    {opcion.RazonSocial && (
                    <small className={`${estaSeleccionado(opcion.id) ? 'text-light' : 'text-muted'}`}>
                        {opcion.RazonSocial}
                    </small>
                    )}
                </div>
            ) : (
                <div className="d-flex flex-column align-items-start w-100">
                    <span className="font-weight-medium p-0 m-0">
                        {opcion.nombre}
                    </span>
                </div>
            )}
            
            {estaSeleccionado(opcion.id) && (
              <i className="fas fa-check text-white ml-2"></i>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}