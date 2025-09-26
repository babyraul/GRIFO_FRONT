import React, { useState } from "react";
import DatosMovimientoAlmacen from "./DatosMovimientoAlmacenIngreso";
import { notificarError, notificarMsg } from "../Almacenes/AlmacenNotify";
import ProductFinder from "./ProductFinder";
import MovimientoAlmacenTable from "./MovimientoAlmacenTable";
import moment from "moment";

export default function RegistrarMovimientoAlmacen({ onRegistroCompletado}) {
    const [proveedor, setProveedor] = useState(null);
    const [items, setItems] = useState([]);
    const [linkedDocument, setLinkedDocument] = useState(null);

    const handleChangeProveedor = (proveedor) => {
        setProveedor(proveedor);
    }

    const handleValueChange = (item, fieldName, newValue) => {
        console.log(`Cambio en ${fieldName}:`, { item, newValue });

        setItems(prevState => prevState.map(row =>
            row.IdPresentacion === item.IdPresentacion
                ? { ...row, [fieldName]: newValue }
                : row
        ));

        notificarMsg(`${fieldName} actualizado a ${newValue} para ${item.label}`);
    }

    const handleChooseProduct = async (product) => {
        const costos = await fetchCostos(product.IdPresentacion);

        setItems(prevState => {
            const index = prevState.findIndex(item => item.IdPresentacion === product.IdPresentacion);

            if (index !== -1) {
                return;
            }

            const newItem = {
                ...product,
                Cantidad: 1,
                PrecioVenta: product.Precio,
                PrecioCosto: product.precioCostoIgv,
                Costos: costos,
            };

            newItem.Porcentaje = newItem.PrecioCosto && newItem.PrecioCosto !== 0
                ? Number((((newItem.PrecioVenta - newItem.PrecioCosto) / newItem.PrecioCosto) * 100).toFixed(2))
                : 0;

            return [...prevState, newItem];
        });
    }

    const fetchCostos = async (IdPresentacion) => {
        const response = await fetch(`/api/movimientosAlmacen/costo-historico/${IdPresentacion}`);

        if (!response.ok) {
            return [{ Precio: 0 }, { Precio: 0 }, { Precio: 0 }];
        }

        const data = await response.json();
        return data
    };

    const onChangeLinkedDocument = (linkedDocument) => {
        setLinkedDocument(linkedDocument);
    }

    const handleValidarComprobante = async () => {
        if (!proveedor) {
            notificarError("El campo proveedor es requerido.");
            return;
        }

        if (!linkedDocument) {
            notificarError("Verifique que los datos ingresados son válidos.");
            return;
        }

        const { serie, correlativo, tipoDoc, total: montoImporteVenta, fechaMovimiento: fechaEmision } = linkedDocument;

        try {
            const response = await fetch(`/api/movimientosalmacen/validar-comprobante`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                },
                body: JSON.stringify({
                    consultaComprobante: {
                        numDoc: proveedor.Ruc,
                        serie,
                        correlativo,
                        tipoDoc,
                        montoImporteVenta,
                        fechaEmision,
                    },
                }),
            });

            if (response.status === 200) {
                notificarMsg("El comprobante es válido.");
                guardarMovimiento();
            } else {
                notificarError("El comprobante no es válido o hubo un error al validar.");
                if (window.confirm("¿Desea continuar de todas maneras?")) {
                    guardarMovimiento();
                }
            }
        } catch (error) {
            notificarError(error.message);
        }
    }

    const guardarMovimiento = async () => {
        const req = await fetch("/api/movimientosalmacen/add/", {
            method: "POST",
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                IdMovimientoAlmacen: 1,
                Numero: "",
                FechaRegistro: moment(new Date()).format("YYYY-MM-DD HH:mm"),
                FechaMovimiento: moment(linkedDocument.fechaEmision).format("YYYY-MM-DD HH:mm"),
                IdAlmacen: 3,
                IdTipoDocumentoSunat: linkedDocument.tipoDoc,
                NroDocumentoSunat: `${linkedDocument.serie}-${linkedDocument.correlativo}`,
                DocInterno: "",
                IdOrdenCompra: null,
                NroOrdenCompra: "",
                Estado: "Sin procesar",
                IdProveedor: proveedor.IdProveedor,
                tipoCambio: 0,
                idCce: null,
                idTipoMov: 1,
                total: +linkedDocument.total,
            })
        });

        const rpta = await req.json();

        if (
            Array.isArray(rpta) &&
            rpta.length > 0 &&
            Array.isArray(rpta[0]) &&
            rpta[0].length > 0 &&
            Array.isArray(rpta[0][0]) &&
            rpta[0][0].length > 0 &&
            rpta[0][0][0].estado
        ) {
            const movimientoId = rpta[0][0][0].estado;
            onRegistroCompletado(+movimientoId)
        } else {
            notificarError("Error al registrar el movimiento.");
        }
    }

    return <div className="container-fluid" style={{ width: '100%' }}>
        <nav>
            <div class="nav nav-tabs" id="nav-tab" role="tablist">
                <button class="nav-link active" id="nav-info-tab" data-toggle="tab" data-target="#nav-info" type="button" role="tab" aria-controls="nav-info" aria-selected="true">Datos de movimiento</button>
                <button class="nav-link text-muted" id="nav-items-tab" data-toggle="tab" data-target="#nav-items" type="button" role="tab" aria-controls="nav-items" aria-selected="false">Items</button>
            </div>
        </nav>

        <div class="tab-content" id="nav-tabContent">
            <div class="tab-pane fade show active" id="nav-info" role="tabpanel" aria-labelledby="nav-info-tab">
                <div className="row">
                    <div className="col-12">
                        <DatosMovimientoAlmacen
                            proveedor={proveedor}
                            handleChangeProveedor={handleChangeProveedor}
                            onChangeLinkedDocument={onChangeLinkedDocument}
                        />
                    </div>
                </div>
            </div>
            <div class="tab-pane fade" id="nav-items" role="tabpanel" aria-labelledby="nav-items-tab">
            </div>
        </div>

        <div className="d-flex justify-content-between">
            <button type="button" className="btn btn-danger">Cancelar</button>
            <button type="button" className="btn btn-info" onClick={handleValidarComprobante}>Validar movimiento</button>
        </div>    
    </div>
}