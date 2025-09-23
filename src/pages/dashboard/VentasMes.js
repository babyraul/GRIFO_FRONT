import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import './NuevoDashboard.css';

const DashboardVentasMes = ({ dataVentasPorSemana, MesActual }) => {
    const tieneDatos = dataVentasPorSemana && Array.isArray(dataVentasPorSemana) && dataVentasPorSemana.length > 0;
    
    if (!tieneDatos) {
        return (
            <div className="dashboard-container">
                <div className="loading-state">
                    <div className="spinner"></div>
                    <h3>Cargando datos de ventas...</h3>
                </div>
            </div>
        );
    }

    const salesData = dataVentasPorSemana.map(semana => ({
        semana: `${semana.Semana}`,
        ventas: parseFloat(semana.Ventas || 0),
        compras: parseFloat(semana.Compras || 0),
        cantidadVentas: parseInt(semana.CantidadVentas || 0),
        cantidadCompras: parseInt(semana.CantidadCompras || 0)
    }));

    // Estadísticas de Ventas y Compras
    const TotalVentas = salesData.reduce((total, item) => total + item.ventas, 0).toFixed(2);
    const TotalCompras = salesData.reduce((total, item) => total + item.compras, 0).toFixed(2);
    const MayorVenta = Math.max(...salesData.map(item => item.ventas)).toFixed(2);
    const MenorVenta = Math.min(...salesData.map(item => item.ventas)).toFixed(2);
    const MayorCompra = Math.max(...salesData.map(item => item.compras)).toFixed(2);
    const MenorCompra = Math.min(...salesData.map(item => item.compras)).toFixed(2);
    const Balance = (TotalVentas - TotalCompras).toFixed(2);

    // Estadísticas de Cantidades
    const TotalCantidadVentas = salesData.reduce((total, item) => total + item.cantidadVentas, 0);
    const TotalCantidadCompras = salesData.reduce((total, item) => total + item.cantidadCompras, 0);
    const MayorCantidadVentas = Math.max(...salesData.map(item => item.cantidadVentas));
    const MayorCantidadCompras = Math.max(...salesData.map(item => item.cantidadCompras));
    const MenorCantidadVentas = Math.min(...salesData.map(item => item.cantidadVentas));
    const MenorCantidadCompras = Math.min(...salesData.map(item => item.cantidadCompras));

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h2 className="text-center">Dashboard de Ventas - {MesActual}</h2>
                <div className="header-stats">
                    <div className="stat-card primary">
                        <span className="stat-label">Total Ventas</span>
                        <span className="stat-value">S/ {TotalVentas}</span>
                    </div>
                    <div className="stat-card secondary">
                        <span className="stat-label">Total Compras</span>
                        <span className="stat-value">S/ {TotalCompras}</span>
                    </div>
                    <div className={`stat-card ${Balance >= 0 ? 'success' : 'danger'}`}>
                        <span className="stat-label">Balance</span>
                        <span className="stat-value">S/ {Balance}</span>
                    </div>
                </div>

                <div className="header-stats">
                    <div className="stat-card info">
                        <span className="stat-label">Total Transacciones Ventas</span>
                        <span className="stat-value">{TotalCantidadVentas}</span>
                    </div>
                    <div className="stat-card dark">
                        <span className="stat-label">Total Transacciones Compras</span>
                        <span className="stat-value">{TotalCantidadCompras}</span>
                    </div>
                </div>
            </div>

            <div className="dashboard-content">
                <div className="chart-container">
                    <h3>Ventas y Compras por Semana</h3>
                    <ResponsiveContainer width="100%" height={400}>
                        <BarChart
                            data={salesData}
                            margin={{
                                top: 20,
                                right: 30,
                                left: 20,
                                bottom: 5,
                            }}
                        >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="semana" />
                            <YAxis tickFormatter={(value) => `S/ ${value}`}/>
                            <Tooltip            
                                formatter={(value, name) => {
                                    if (name === 'ventas' || name === 'compras') {
                                        return [`S/ ${value.toFixed(2)}`, name === 'ventas' ? 'Ventas' : 'Compras'];
                                    }
                                    return [value, name];
                                }}
                            />
                            <Legend />
                            <Bar dataKey="ventas" fill="#4CAF50" name="Ventas" />
                            <Bar dataKey="compras" fill="#F44336" name="Compras" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-container">
                    <h3>Cantidad de Transacciones por Semana</h3>
                    <ResponsiveContainer width="100%" height={400}>
                        <BarChart
                            data={salesData}
                            margin={{
                                top: 20,
                                right: 30,
                                left: 20,
                                bottom: 5,
                            }}
                        >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="semana" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="cantidadVentas" fill="#2196F3" name="Transacciones Ventas" />
                            <Bar dataKey="cantidadCompras" fill="#9C27B0" name="Transacciones Compras" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="stats-highlights">
                    <div className="highlight-card">
                        <h4 className="text-center">Máximo y Mínimo</h4>
                        <div className="highlight-content">
                            <div className="highlight-item">
                                <span className="highlight-label">Mayor Venta</span>
                                <span className="highlight-value sales">S/ {MayorVenta}</span>
                                <span className="highlight-label">Cantidad</span>
                                <span className="highlight-value info">{MayorCantidadVentas}</span>
                            </div>
                            <div className="highlight-item">
                                <span className="highlight-label">Mayor Compra</span>
                                <span className="highlight-value sales">S/ {MayorCompra} </span>
                                <span className="highlight-label">Cantidad</span>
                                <span className="highlight-value info">{MayorCantidadCompras}</span>
                            </div>
                            <div className="highlight-item">
                                <span className="highlight-label">Menor Venta</span>
                                <span className="highlight-value purchases">S/ {MenorVenta}</span>
                                <span className="highlight-label">Cantidad</span>
                                <span className="highlight-value info">{MenorCantidadVentas}</span>
                            </div>
                            <div className="highlight-item">
                                <span className="highlight-label">Menor Compra</span>
                                <span className="highlight-value purchases">S/ {MenorCompra}</span>
                                <span className="highlight-label">Cantidad</span>
                                <span className="highlight-value info">{MenorCantidadCompras}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="weekly-breakdown">
                    <h3 className="text-center">Desglose Semanal Completo</h3>
                    <div className="weekly-cards">
                        {salesData.map((item, index) => {
                            const weeklyBalance = (item.ventas - item.compras).toFixed(2);
                            return (
                                <div key={index} className="week-card">
                                    <h4 className="text-center">{item.semana}</h4>
                                    <div className="week-stats">
                                        <div className="week-stat">
                                            <span className="week-label">Ventas</span>
                                            <span className="week-value sales">S/ {item.ventas.toFixed(2)}</span>
                                        </div>
                                        <div className="week-stat">
                                            <span className="week-label">Compras</span>
                                            <span className="week-value purchases">S/ {item.compras.toFixed(2)}</span>
                                        </div>
                                        <div className="week-stat">
                                            <span className="week-label">Balance</span>
                                            <span className={`week-value ${weeklyBalance >= 0 ? 'positive' : 'negative'}`}>
                                                S/ {weeklyBalance}
                                            </span>
                                        </div>
                                        <div className="week-stat">
                                            <span className="week-label">Trans. Ventas</span>
                                            <span className="week-value info">{item.cantidadVentas}</span>
                                        </div>
                                        <div className="week-stat">
                                            <span className="week-label">Trans. Compras</span>
                                            <span className="week-value dark">{item.cantidadCompras}</span>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardVentasMes;