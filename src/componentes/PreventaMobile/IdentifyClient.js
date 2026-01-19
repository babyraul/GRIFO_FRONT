import React, { useState, useEffect, useCallback, useRef } from "react";
import ClientPicker from "../invoice/ClientPicker";

export function IdentifyClient({ onChangeClient }) {
    const [docType, setDocType] = useState("1"); // Por defecto: VALE
    const [docNumber, setDocNumber] = useState("99999999");
    const [clientData, setClientData] = useState(null);
    const [clientName, setClientName] = useState("");
    const [isInitialLoad, setIsInitialLoad] = useState(true);
    const prevDocNumberRef = useRef("99999999");

    // Efecto para el cliente por defecto (solo al montar)
    useEffect(() => {
        const fetchDefaultClient = async () => {
            try {
                const req = await fetch(`/api/preVentas/traerCliente/99999999`);
                if (req.ok) {
                    const data = await req.json();
                    if (Array.isArray(data) && data.length > 0) {
                        setClientData(data[0]);
                    }
                }
            } catch (e) {
                console.error("Error al cargar cliente por defecto:", e);
            }
        };
        fetchDefaultClient();
    }, []);

    // Efecto para actualizar cliente y nombre cuando cambia clientData
    useEffect(() => {
        if (!clientData) {
            setClientName("");
            onChangeClient(null);
            return;
        }

        setClientName(clientData.RazonSocial || clientData.Nombre || "");
        onChangeClient(clientData);
    }, [clientData, onChangeClient]);

    // Función para buscar cliente
    const fetchClient = async (numero) => {
        try {
            const req = await fetch(`/api/preVentas/traerCliente/${numero}`);
            
            if (!req.ok) {
                return null;
            }

            const data = await req.json();
            
            if (!Array.isArray(data) || data.length === 0) {
                return null;
            }

            return data[0];
        } catch (e) {
            console.error("Error al buscar cliente:", e);
            return null;
        }
    };

    // Función para determinar el tipo de documento sugerido basado en el número
    const getSuggestedDocType = useCallback((docNum) => {
        if (typeof docNum !== 'string') return "1";
        
        // Si es DNI (8 dígitos)
        if (docNum.length === 8 && /^\d{8}$/.test(docNum)) {
            return "4"; // BOLETA
        }
        
        // Si es RUC (11 dígitos, empieza con 10 o 20)
        if (docNum.length === 11 && /^(10|20)\d{9}$/.test(docNum)) {
            return "2"; // FACTURA
        }
        
        // Para otros casos (incluyendo "99999999"), mantener el tipo actual o usar VALE
        return "1"; // VALE
    }, []);

    // Efecto para manejar cambios en el número de documento
    useEffect(() => {
        // Evitar procesar en la carga inicial o si no ha cambiado
        if (isInitialLoad || docNumber === prevDocNumberRef.current) return;
        
        prevDocNumberRef.current = docNumber;
        
        // Solo sugerir cambio automático si no es VALE
        if (docType !== "1") {
            const suggestedDocType = getSuggestedDocType(docNumber);
            
            // Si el usuario tiene seleccionado FACTURA o BOLETA, 
            // y escribe un número que corresponde a otro tipo, sugerir cambio
            if (docType === "2" && suggestedDocType === "4") {
                // El usuario tenía FACTURA pero escribió un DNI -> cambiar a BOLETA
                setDocType("4");
            } else if (docType === "4" && suggestedDocType === "2") {
                // El usuario tenía BOLETA pero escribió un RUC -> cambiar a FACTURA
                setDocType("2");
            } else if (docType !== "1" && suggestedDocType === "1") {
                // El usuario tenía FACTURA/BOLETA pero escribió algo inválido
                // Mantener el tipo actual
            }
        }
        
        // Buscar cliente solo para FACTURA o BOLETA válidos
        if (docType === "4" && docNumber.length === 8 && /^\d{8}$/.test(docNumber)) {
            // Buscar DNI
            const searchClient = async () => {
                const client = await fetchClient(docNumber);
                setClientData(client);
            };
            searchClient();
        } else if (docType === "2" && docNumber.length === 11 && /^(10|20)\d{9}$/.test(docNumber)) {
            // Buscar RUC
            const searchClient = async () => {
                const client = await fetchClient(docNumber);
                setClientData(client);
            };
            searchClient();
        } else if (docType === "1") {
            // Para VALE, buscar si es el número por defecto
            if (docNumber === "99999999") {
                const fetchDefaultClient = async () => {
                    const client = await fetchClient("99999999");
                    setClientData(client);
                };
                fetchDefaultClient();
            } else {
                // Para otros números en VALE, limpiar cliente
                setClientData(null);
            }
        }
        
        setIsInitialLoad(false);
    }, [docNumber, docType, getSuggestedDocType, isInitialLoad]);

    // Manejar cambio MANUAL del tipo de documento
    const handleDocTypeChange = (e) => {
        const newDocType = e.target.value;
        
        // Guardar el tipo anterior para comparar
        const oldDocType = docType;
        
        // Actualizar el tipo de documento
        setDocType(newDocType);
        
        // Si cambiamos de VALE a FACTURA/BOLETA, verificar si el número actual es válido
        if (oldDocType === "1" && newDocType !== "1") {
            const suggestedDocType = getSuggestedDocType(docNumber);
            
            // Si el número actual no coincide con el nuevo tipo, limpiar cliente
            if ((newDocType === "4" && suggestedDocType !== "4") || 
                (newDocType === "2" && suggestedDocType !== "2")) {
                setClientData(null);
                setClientName("");
            }
        }
        
        // Si cambiamos a VALE, buscar el cliente por defecto
        if (newDocType === "1") {
            if (docNumber === "99999999") {
                const fetchDefaultClient = async () => {
                    const client = await fetchClient("99999999");
                    setClientData(client);
                };
                fetchDefaultClient();
            } else {
                setClientData(null);
            }
        }
    };

    // Manejar selección de cliente desde el ClientPicker
    const handleSelectClient = (client) => {
        if (!client) {
            setClientData(null);
            setClientName("");
            return;
        }
        
        const clientDocNumber = client.NumeroDocumento || "99999999";
        
        // Actualizar número de documento
        setDocNumber(clientDocNumber);
        
        // Determinar automáticamente el tipo de documento basado en el número del cliente
        if (clientDocNumber.length === 8 && /^\d{8}$/.test(clientDocNumber)) {
            setDocType("4"); // BOLETA para DNI
        } else if (clientDocNumber.length === 11 && /^(10|20)\d{9}$/.test(clientDocNumber)) {
            setDocType("2"); // FACTURA para RUC
        } else {
            setDocType("1"); // VALE para otros casos
        }
        
        // Actualizar datos del cliente
        setClientData(client);
    };

    return (
        <>
            <select 
                name="selector" 
                className='abed-preventa__tipo--comprobante--select' 
                value={docType} 
                onChange={handleDocTypeChange}
            >
                <option className='preventa__tipo--comprobante--option' value="1">VALE</option>
                <option className='preventa__tipo--comprobante--option' value="2">FACTURA</option>
                <option className='preventa__tipo--comprobante--option' value="4">BOLETA</option>
            </select>

            <ClientPicker
                onSelectClient={handleSelectClient}
                defaultClient={docNumber}
                className="custom-client-picker"
            />

            {clientName && (
                <div className='abed-ingresar_cliente'>
                    <span className="fw-bold">{clientName}</span>
                    {clientData?.NumeroDocumento && (
                        <small className="ms-2 text-muted">
                            ({docType === "2" ? "RUC" : docType === "4" ? "DNI" : "VALE"}: {clientData.NumeroDocumento})
                        </small>
                    )}
                </div>
            )}
        </>
    );
}