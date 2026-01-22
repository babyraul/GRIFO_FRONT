import React, { useState, useEffect, useCallback, useRef } from "react";
import ClientPicker from "../invoice/ClientPicker";
import { BOLETA, FACTURA, VALE } from "../../Global";

export function IdentifyClient({ onChangeClient }) {
    const [docType, setDocType] = useState("1"); // Por defecto: VALE
    const [docNumber, setDocNumber] = useState("99999999");
    const [clientData, setClientData] = useState(null);
    const [clientName, setClientName] = useState("");
    const [isInitialLoad, setIsInitialLoad] = useState(true);
    const [nroTipoDocumento, setNroTipoDocumento] = useState("");
    const prevDocNumberRef = useRef("99999999");

    // Efecto para el cliente por defecto (solo al montar)
    useEffect(() => {
        const fetchDefaultClient = async () => {
            try {
                const req = await fetch(`/api/preVentas/traerCliente/99999999`);
                if (req.ok) {
                    const data = await req.json();
                    if (Array.isArray(data) && data.length > 0) {
                        const defaultClient = data[0];
                        setClientData(defaultClient);
                        setNroTipoDocumento(defaultClient.NroTipoDocumento || "");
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
            setNroTipoDocumento("");
            onChangeClient(null);
            return;
        }

        setClientName(clientData.RazonSocial || clientData.Nombre || "");
        setNroTipoDocumento(clientData.NroTipoDocumento || "");
        
        // Enviar datos completos al padre
        onChangeClient({
            ...clientData,
            tipoComprobante: docType,
            nroTipoDocumento: clientData.NroTipoDocumento || ""
        });
    }, [clientData, onChangeClient, docType]);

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

    // Efecto para manejar cambios en el número de documento
    useEffect(() => {
        // Evitar procesar en la carga inicial o si no ha cambiado
        if (isInitialLoad || docNumber === prevDocNumberRef.current) return;
        
        prevDocNumberRef.current = docNumber;
        
        // LÓGICA SIMPLIFICADA COMO EL PADRE:
        // Cuando el número cambia a 11 dígitos, cambiar automáticamente a FACTURA
        if (docNumber.length === 11) {
            // Cambiar a FACTURA si no lo está ya
            if (docType !== "2") {
                setDocType("2");
            }
            
            // Buscar cliente por RUC
            const searchClient = async () => {
                const client = await fetchClient(docNumber);
                setClientData(client);
            };
            searchClient();
        } 
        // Para DNI (8 dígitos) - NO cambiar automáticamente a BOLETA
        // Solo buscar cliente si ya tenemos BOLETA seleccionada
        else if (docNumber.length === 8 && /^\d{8}$/.test(docNumber) && docType === "4") {
            // Buscar cliente por DNI
            const searchClient = async () => {
                const client = await fetchClient(docNumber);
                setClientData(client);
            };
            searchClient();
        }
        // Si es el número por defecto y tenemos VALE
        else if (docNumber === "99999999" && docType === "1") {
            // Cargar cliente por defecto
            const fetchDefaultClient = async () => {
                const client = await fetchClient("99999999");
                setClientData(client);
            };
            fetchDefaultClient();
        }
        // Para otros casos en VALE
        else if (docType === "1") {
            // Para VALE con números diferentes al por defecto, limpiar cliente
            if (docNumber !== "99999999") {
                setClientData(null);
            }
        }
        // Si el número no es válido para el tipo actual, limpiar cliente
        else if ((docType === "4" && (docNumber.length !== 8 || !/^\d{8}$/.test(docNumber))) ||
                 (docType === "2" && docNumber.length !== 11)) {
            setClientData(null);
        }
        
        setIsInitialLoad(false);
    }, [docNumber, docType, isInitialLoad]);

    // Manejar cambio MANUAL del tipo de documento
    const handleDocTypeChange = (e) => {
        const newDocType = e.target.value;
        const oldDocType = docType;
        
        // Actualizar el tipo de documento
        setDocType(newDocType);
        
        // LÓGICA COPIADA DEL PADRE:
        // Si cambiamos a FACTURA y el número tiene 11 dígitos, buscar cliente
        if (newDocType === "2" && docNumber.length === 11) {
            const searchClient = async () => {
                const client = await fetchClient(docNumber);
                setClientData(client);
            };
            searchClient();
        }
        // Si cambiamos a BOLETA y el número tiene 8 dígitos, buscar cliente
        else if (newDocType === "4" && docNumber.length === 8 && /^\d{8}$/.test(docNumber)) {
            const searchClient = async () => {
                const client = await fetchClient(docNumber);
                setClientData(client);
            };
            searchClient();
        }
        // Si cambiamos a VALE
        else if (newDocType === "1") {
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
        // Si cambiamos de un tipo a otro y el número no es compatible, limpiar cliente
        else if (oldDocType !== newDocType) {
            // Si cambiamos de FACTURA/BOLETA a otro tipo y el número no es compatible
            if ((oldDocType === "2" && newDocType === "4" && docNumber.length !== 8) ||
                (oldDocType === "4" && newDocType === "2" && docNumber.length !== 11)) {
                setClientData(null);
                setClientName("");
            }
        }
    };

    // Manejar selección de cliente desde el ClientPicker
    const handleSelectClient = (client) => {
        if (!client) {
            setClientData(null);
            setClientName("");
            setNroTipoDocumento("");
            setDocNumber("");
            setDocType("1"); // Volver a VALE
            return;
        }
        
        const clientDocNumber = client.NumeroDocumento || "";
        
        // Actualizar número de documento
        setDocNumber(clientDocNumber);
        
        // LÓGICA DEL PADRE: Si tiene 11 dígitos -> FACTURA, sino mantener VALE o actual
        // El padre en línea 636-639 tiene esta lógica:
        // IdTipoDocumentoSunat: c.NroTipoDocumento.length === 11 ? FACTURA : state.payload.IdTipoDocumentoSunat,
        if (clientDocNumber.length === 11) {
            setDocType("2"); // FACTURA para RUC de 11 dígitos
        } else {
            // Para DNI (8 dígitos) o otros, NO cambiar automáticamente
            // Mantener el tipo actual o usar VALE si no hay cliente
            if (!clientData) {
                setDocType("1"); // VALE por defecto
            }
        }
        
        // Actualizar datos del cliente
        setClientData(client);
        setNroTipoDocumento(client.NroTipoDocumento || "");
    };

    // Función personalizada para ClientPicker que intercepta la selección
    const customHandleSelectClient = (client) => {
        handleSelectClient(client);
        
        // También llamar a onChangeClient directamente con los datos
        if (client && onChangeClient) {
            onChangeClient({
                ...client,
                tipoComprobante: client.NumeroDocumento?.length === 11 ? "2" : docType,
                nroTipoDocumento: client.NroTipoDocumento || ""
            });
        }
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
                onSelectClient={customHandleSelectClient}
                defaultClient={docNumber}
                className="custom-client-picker"
            />

            {clientName && (
                <div className='abed-ingresar_cliente'>
                    <span className="fw-bold">{clientName}</span>
                    {clientData?.NumeroDocumento && (
                        <small className="ms-2 text-muted">
                            ({docType === "2" ? "RUC" : docType === "4" ? "DNI" : "VALE"}: {clientData.NumeroDocumento})
                            {nroTipoDocumento && (
                                <span className="ms-2">
                                    (Tipo: {nroTipoDocumento})
                                </span>
                            )}
                        </small>
                    )}
                </div>
            )}
        </>
    );
}