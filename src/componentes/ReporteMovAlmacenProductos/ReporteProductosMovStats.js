import React from 'react';

const ReporteEgresoStats = ({ reporteEgreso = [], tipoMovTexto = 'Egreso' }) => {
    if (!Array.isArray(reporteEgreso) || reporteEgreso.length === 0) {
        return null;
    }

    const totalMovimientos = reporteEgreso.length;
    const totalMonto = reporteEgreso.reduce((acc, item) => acc + parseFloat(item.Total || 0), 0);
    const totalUnidades = reporteEgreso.reduce((acc, item) => acc + parseFloat(item.Cantidad || 0), 0);
    const promedioPorMovimiento = totalMovimientos > 0 ? totalMonto / totalMovimientos : 0;

    const resumenPorTipo = Object.values(
        reporteEgreso.reduce((acc, item) => {
            const tipo = item.TipoTransaccion || 'SIN TIPO';
            if (!acc[tipo]) {
                acc[tipo] = {
                    tipo,
                    movimientos: 0,
                    cantidad: 0,
                    monto: 0
                };
            }

            acc[tipo].movimientos += 1;
            acc[tipo].cantidad += parseFloat(item.Cantidad || 0);
            acc[tipo].monto += parseFloat(item.Total || 0);
            return acc;
        }, {})
    ).sort((a, b) => b.monto - a.monto);

    const topProductos = Object.values(
        reporteEgreso.reduce((acc, item) => {
            const producto = item.Producto || 'SIN PRODUCTO';
            const presentacion = item.Presentacion || 'SIN PRESENTACIÓN';
            const key = `${producto}__${presentacion}`;

            if (!acc[key]) {
                acc[key] = {
                    producto,
                    presentacion,
                    cantidad: 0,
                    monto: 0,
                    movimientos: 0
                };
            }

            acc[key].cantidad += parseFloat(item.Cantidad || 0);
            acc[key].monto += parseFloat(item.Total || 0);
            acc[key].movimientos += 1;
            return acc;
        }, {})
    )
        .sort((a, b) => b.monto - a.monto)
        .slice(0, 5);

    return (
        <>
            <div className="row mb-3">
                <div className="col-12 col-md-3 mb-2">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <small className="text-muted d-block">Movimientos</small>
                            <h4 className="mb-0">{totalMovimientos}</h4>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-md-3 mb-2">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <small className="text-muted d-block">Monto Total</small>
                            <h4 className="mb-0">S/ {totalMonto.toFixed(2)}</h4>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-md-3 mb-2">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <small className="text-muted d-block">Unidades Totales</small>
                            <h4 className="mb-0">{totalUnidades.toFixed(2)}</h4>
                        </div>
                    </div>
                </div>
                <div className="col-12 col-md-3 mb-2">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <small className="text-muted d-block">Promedio por Movimiento</small>
                            <h4 className="mb-0">S/ {promedioPorMovimiento.toFixed(2)}</h4>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row mb-3">
                <div className="col-12 col-lg-6 mb-3">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-header bg-light">
                            <strong>Resumen por Tipo de Transacción</strong>
                        </div>
                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table table-sm mb-0">
                                    <thead>
                                        <tr>
                                            <th>Tipo</th>
                                            <th className="text-right">Mov.</th>
                                            <th className="text-right">Cantidad</th>
                                            <th className="text-right">Monto</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {resumenPorTipo.map((item, idx) => (
                                            <tr key={`tipo_${idx}`}>
                                                <td>{item.tipo}</td>
                                                <td className="text-right">{item.movimientos}</td>
                                                <td className="text-right">{item.cantidad.toFixed(2)}</td>
                                                <td className="text-right">S/ {item.monto.toFixed(2)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-12 col-lg-6 mb-3">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-header bg-light">
                            <strong>Top 5 Productos por {tipoMovTexto}</strong>
                        </div>
                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table table-sm mb-0">
                                    <thead>
                                        <tr>
                                            <th>Producto</th>
                                            <th className="text-right">Mov.</th>
                                            <th className="text-right">Cantidad</th>
                                            <th className="text-right">Monto</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {topProductos.map((item, idx) => (
                                            <tr key={`prod_${idx}`}>
                                                <td>{item.producto} - {item.presentacion}</td>
                                                <td className="text-right">{item.movimientos}</td>
                                                <td className="text-right">{item.cantidad.toFixed(2)}</td>
                                                <td className="text-right">S/ {item.monto.toFixed(2)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ReporteEgresoStats;
