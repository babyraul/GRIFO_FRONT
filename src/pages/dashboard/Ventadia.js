import React from 'react';
import {
  BarChart,
  PieChart,
  Bar,
  Pie,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';
import './NuevoDashboard.css';

const COLORS = ['#28a745', '#3a2c91', '#6c757d', '#00D8FE', '#ffc107'];

const DashboardRecharts = ({ dataVentasDia }) => {
  // Verificar si hay datos y extraer el primer elemento del array
  const ventasData = dataVentasDia && dataVentasDia.length > 0 ? dataVentasDia[0] : null;
  
  // Preparar datos para el gráfico de documentos
  const salesData = ventasData ? [
    { 
      metodo: 'Boletas', 
      ventas: parseFloat(ventasData.Boletas || 0),
      cantidad: parseInt(ventasData.CantidadBoletas || 0)
    },
    { 
      metodo: 'Facturas', 
      ventas: parseFloat(ventasData.Facturas || 0),
      cantidad: parseInt(ventasData.CantidadFacturas || 0)
    },
    { 
      metodo: 'Vales', 
      ventas: parseFloat(ventasData.Vales || 0),
      cantidad: parseInt(ventasData.CantidadVales || 0)
    }
  ] : [];

  // Datos de ejemplo para medios de pago (puedes reemplazar con datos reales si los tienes)
  const methodSales = [
    { metodo: 'Efectivo', ventas: 4650.44 },
    { metodo: 'Yape', ventas: 6541.14 },
    { metodo: 'Pos', ventas: 3514.50 },
    { metodo: 'Plin', ventas: 1340 },
    { metodo: 'Otros', ventas: 150 }
  ];

  // Si no hay datos, mostrar mensaje
  if (!ventasData) {
    return (
      <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', textAlign: 'center' }}>
        <h3>Cargando datos de ventas...</h3>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>

      <div style={{ 
        display: 'flex', 
        width: "100%", 
        marginBottom: '30px', 
        gap: '20px',
        flexWrap: 'wrap'
      }}>
        {/* Gráfico de Barras - Medios de Pago */}
        <div style={{ 
          flex: '1 1 48%', 
          minWidth: '300px',
          marginBottom: '30px' 
        }}>
          <h3>Ventas por Medio de Pago</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={methodSales}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                type="number" 
                tickFormatter={(value) => `S/ ${value}`}
              />
              <YAxis type="category" dataKey="metodo" />
              <Tooltip 
                formatter={(value) => [`S/ ${value.toFixed(2)}`, 'Monto']}
              />
              <Legend />
              <Bar 
                dataKey="ventas" 
                name="Ventas S/"
              >
                {methodSales.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Gráfico Circular - Medios de Pago */}
        <div style={{ 
          flex: '1 1 48%', 
          minWidth: '300px',
          marginBottom: '30px' 
        }}>
          <h3>Distribución Porcentual</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={methodSales}
                cx="50%"
                cy="50%"
                outerRadius={80}
                innerRadius={50}
                dataKey="ventas"
                nameKey="metodo"
                label={({ percent }) => `${(percent * 100).toFixed(1)}%`}
                labelLine={false}
              >
                {methodSales.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                formatter={(value, name, props) => [
                  `S/ ${value.toFixed(2)} (${(props.payload.percent * 100).toFixed(1)}%)`, 
                  props.payload.metodo
                ]} 
              />
              <Legend 
                formatter={(value, entry, index) => (
                  <span style={{ color: '#333', fontSize: '12px' }}>
                    {value}
                  </span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Resumen de ventas por documento */}
      <div style={{ 
        backgroundColor: '#f8f9fa', 
        padding: '15px', 
        borderRadius: '5px',
        marginBottom: '20px'
      }}>
        <h4 className='text-center'>Resumen de Ventas por Documento</h4>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
          {salesData.map((item, index) => (
            <div key={index} style={{ 
              flex: '1', 
              minWidth: '150px', 
              padding: '10px', 
              backgroundColor: 'white', 
              borderRadius: '5px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              <h5 style={{ margin: '0 0 5px 0', color: COLORS[index % COLORS.length] }}>
                {item.metodo}
              </h5>
              <p style={{ margin: '0', fontSize: '14px' }}>
                Monto: S/ {item.ventas.toFixed(2)}
              </p>
              <p style={{ margin: '0', fontSize: '14px' }}>
                Cantidad: {item.cantidad}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ 
        flex: '1 1 100%', 
        marginBottom: '30px' 
      }}>
        <h3>Ventas por Tipo de Documento</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={salesData}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="metodo" />
            <YAxis tickFormatter={(value) => `S/ ${value}`}/>
            <Tooltip 
              formatter={(value, name, props) => {
                if (name === 'ventas') {
                  return [`S/ ${value.toFixed(2)}`, 'Monto'];
                } else {
                  return [value, 'Cantidad'];
                }
              }}
            />
            <Legend />
            <Bar dataKey="ventas" fill="#01a59c" name="Monto (S/)" />
            <Bar dataKey="cantidad" fill="#8884d8" name="Cantidad" />
          </BarChart>
        </ResponsiveContainer>
      </div>


    </div>
  );
};

export default DashboardRecharts;