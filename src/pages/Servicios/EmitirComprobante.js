import React, { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import '../styles/EmitirComprobante.css';
import '../../componentes/styles/PreVenta.css';
import Notify from '../../componentes/Notify';
import ClientSelector from '../../componentes/invoice/ClientSelector';
import CustomSelect from '../../componentes/shared/CustomSelect';
import { BOLETA, FACTURA } from '../../Global';
import AddItemButton from './componentes/AddItemButton';
import ItemsTable from './componentes/ItemsTable';

const formaPagoOptions = [
    { id: 'CONTADO', nombre: 'CONTADO' },
    { id: 'CREDITO', nombre: 'CREDITO' }
];

const monedaOptions = [
    { id: 'SOLES', nombre: 'SOLES' },
    { id: 'DOLARES', nombre: 'DOLARES' }
];

const tipoDocOptions = [
    { id: BOLETA, nombre: 'Boleta Electrónica' },
    { id: FACTURA, nombre: 'Factura Electrónica' }
];

const EmitirComprobante = () => {
    const [cliente, setCliente] = useState(null);
    const [tipoOperacion, setTipoOperacion] = useState('0101');
    const [tipoOperacionOptions, setTipoOperacionOptions] = useState([]);
    const [unidadOptions, setUnidadOptions] = useState([]);
    const [igvOptions, setIgvOptions] = useState([]);
    const [tipoDoc, setTipoDoc] = useState(BOLETA);
    const [fechaEmision, setFechaEmision] = useState(new Date().toISOString().slice(0, 16));
    const [items, setItems] = useState([]);
    const [formaPago, setFormaPago] = useState('CONTADO');
    const [moneda, setMoneda] = useState('DOLARES');
    const [tipoCambio, setTipoCambio] = useState('3.75');
    const [observacion, setObservacion] = useState('');

    const [availableTipoDocOptions, setAvailableTipoDocOptions] = useState(tipoDocOptions);

    useEffect(() => {
        const fetchTipoOperaciones = async () => {
            try {
                const response = await fetch('/api/servicios/tipo-operacion');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setTipoOperacionOptions(data);
            } catch (error) {
                console.error("Error al cargar tipos de operación:", error);
            }
        };
        const fetchUnidades = async () => {
            try {
                const response = await fetch('/api/servicios/unidades');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setUnidadOptions(data);
            } catch (error) {
                console.error("Error al cargar unidades:", error);
            }
        };
        const fetchAfectacionIgv = async () => {
            try {
                const response = await fetch('/api/servicios/afectacion-igv');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setIgvOptions(data);
            } catch (error) {
                console.error("Error al cargar afectación IGV:", error);
            }
        };
        fetchTipoOperaciones();
        fetchUnidades();
        fetchAfectacionIgv();
    }, []);

    useEffect(() => {
        if (!cliente) {
            setAvailableTipoDocOptions([]);
            return;
        }

        const docNum = cliente.NroTipoDocumento || cliente.NumeroDocumento || "";
        
        if (docNum.length === 8) {
            setAvailableTipoDocOptions(tipoDocOptions.filter(opt => opt.id === BOLETA));
            setTipoDoc(BOLETA);
        } else if (docNum.length === 11) {
            setAvailableTipoDocOptions(tipoDocOptions);
        } else {
            setAvailableTipoDocOptions(tipoDocOptions.filter(opt => opt.id === BOLETA));
            setTipoDoc(BOLETA);
        }
    }, [cliente]);

    const handleAddItem = (newItem) => {
        const itemWithId = {
            ...newItem,
            id: Date.now()
        };
        setItems([...items, itemWithId]);
    };

    const removeItem = (id) => {
        setItems(items.filter(item => item.id !== id));
    };

    const handleItemChange = (id, field, value) => {
        setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
    };

    const calculateTotals = () => {
        return {
            gravadas: '0.00',
            exoneradas: '0.00',
            inafectas: '0.00',
            igv: '0.00',
            total: '0.00'
        };
    };

    const totals = calculateTotals();

    const handleEmitir = () => {
        if (!cliente) return Notify('Debe seleccionar un cliente', 'error');
        Notify('Comprobante emitido correctamente (Simulado)');
    };

    const isFieldDisabled = !cliente;

    return (
        <div className="emitir-comprobante-container">
            <div className="emitir-body container-fluid">
                <h3 className='mb-2 text-left font-weight-bold' style={{'color': "#009688"}}>Emisión comprobante Electrónico</h3>
                <div className='row'>
                    <div className='col col-md-8 col-lg-9 mb-2'>
                        <label>Cliente:</label>
                        <ClientSelector onSelectClient={(cli) => setCliente(cli)} />
                    </div>
                    <div className="col col-md-4 col-lg-3 mb-2">
                        <div className="form-group-custom">
                            <label>Fecha emisión</label>
                            <input 
                                type="datetime-local" 
                                className="form-input-custom" 
                                value={fechaEmision}
                                onChange={(e) => setFechaEmision(e.target.value)}
                                disabled={isFieldDisabled}
                            />
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-6 col-lg-3">
                        <div className="form-group-custom">
                            <label>Tipo de documento</label>
                            <CustomSelect 
                                options={availableTipoDocOptions}
                                label="nombre"
                                value="id"
                                initialValue={tipoDoc}
                                onSelect={(item) => setTipoDoc(item.id)}
                                disabled={isFieldDisabled}
                            />
                        </div>
                    </div>
                    <div className="col-md-6 col-lg-3">
                        <div className="form-group-custom">
                            <label>Tipo de operación</label>
                            <CustomSelect 
                                options={tipoOperacionOptions}
                                label="nombre"
                                value="id"
                                initialValue={tipoOperacion}
                                onSelect={(item) => setTipoOperacion(item.id)}
                                disabled={isFieldDisabled}
                            />
                        </div>
                    </div>
                </div>

                <div className="d-flex justify-content-between align-items-center mt-4">
                    <h5 className="section-title mb-0 border-0">Detalles de venta</h5>
                    <AddItemButton 
                        onAddItem={handleAddItem} 
                        disabled={isFieldDisabled} 
                        unidadOptions={unidadOptions} 
                        igvOptions={igvOptions}
                    />
                </div>

                <ItemsTable 
                    items={items} 
                    onRemoveItem={removeItem} 
                    onItemChange={handleItemChange} 
                    disabled={isFieldDisabled} 
                    unidadOptions={unidadOptions}
                    igvOptions={igvOptions}
                />

                <div className="summary-container">
                    <div className="summary-table">
                        <div className="summary-row">
                            <span>Descuento global</span>
                            <span>0</span>
                        </div>
                        <div className="summary-row">
                            <span>Gravadas</span>
                            <span>{totals.gravadas}</span>
                        </div>
                        <div className="summary-row">
                            <span>Exoneradas</span>
                            <span>{totals.exoneradas}</span>
                        </div>
                        <div className="summary-row">
                            <span>Inafectas</span>
                            <span>{totals.inafectas}</span>
                        </div>
                        <div className="summary-row">
                            <span>Gratuitas</span>
                            <span>0</span>
                        </div>
                        <div className="summary-row">
                            <span>Exportación</span>
                            <span>0</span>
                        </div>
                        <div className="summary-row">
                            <span>ICBPER</span>
                            <span>0</span>
                        </div>
                        <div className="summary-row">
                            <span>IGV</span>
                            <span>{totals.igv}</span>
                        </div>
                        <div className="summary-row total">
                            <span>Total</span>
                            <span>{totals.total}</span>
                        </div>
                    </div>
                </div>

                <h5 className="section-title">Pago</h5>
                <div className="row">
                    <div className="col-md-4">
                        <div className="form-group-custom">
                            <label>Forma de pago</label>
                            <CustomSelect 
                                options={formaPagoOptions}
                                label="nombre"
                                value="id"
                                initialValue={formaPago}
                                onSelect={(item) => setFormaPago(item.id)}
                                disabled={isFieldDisabled}
                            />
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="form-group-custom">
                            <label>Moneda</label>
                            <CustomSelect 
                                options={monedaOptions}
                                label="nombre"
                                value="id"
                                initialValue={moneda}
                                onSelect={(item) => setMoneda(item.id)}
                                disabled={isFieldDisabled}
                            />
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="form-group-custom">
                            <label>Tipo de cambio</label>
                            <input 
                                type="number" 
                                step="0.001"
                                className="form-input-custom" 
                                value={tipoCambio}
                                onChange={(e) => setTipoCambio(e.target.value)}
                                disabled={isFieldDisabled}
                            />
                        </div>
                    </div>
                </div>

                <h5 className="section-title">Observación</h5>
                <div className="form-group-custom">
                    <textarea 
                        className="form-input-custom" 
                        rows="3"
                        value={observacion}
                        onChange={(e) => setObservacion(e.target.value)}
                        disabled={isFieldDisabled}
                    ></textarea>
                </div>

                <div className="emitir-btn-container">
                    <button className="emitir-btn" onClick={handleEmitir} disabled={isFieldDisabled}>
                        EMITIR COMPROBANTE
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EmitirComprobante;
