import React, { useMemo, useState, useEffect } from "react"
import { BotonAddProveedorDos, BotonSearchProveedorDos } from '../Plantillas/Botones'
import Select from 'react-select'
import moment from "moment"
import { NOTA_EGRESO } from "../../Global";

const TIPOS_DOCUMENTO_ASOCIADO = [
    {
        label: "Nota de egreso",
        value: NOTA_EGRESO
    },
]

const UNDEFINED_DOC = -1;

const DatosMovimientoAlmacenSalida = (props) => {
    const [fechaMovimiento, setFechaMovimiento] = useState(
        props.form?.FechaMovimiento ? moment(props.form.FechaMovimiento).format("YYYY-MM-DD") : moment().format("YYYY-MM-DD")
    )
    const [proveedores, setProveedores] = useState([])
    const tiposDocumentoAsociado = TIPOS_DOCUMENTO_ASOCIADO;
    const [documentoAsociado, setDocumentoAsociado] = useState(UNDEFINED_DOC)

    useEffect(() => {
    }, [documentoAsociado])

    useEffect(() => {
        if (!props.onChangeLinkedDocument) {
            return;
        }

        const tipoDocValido = documentoAsociado !== UNDEFINED_DOC;
        const fechaMovimientoValida = fechaMovimiento && moment(fechaMovimiento).isValid();

        if (!(tipoDocValido && fechaMovimientoValida)) {
            console.warn({ tipoDocValido, fechaMovimientoValida })

            props.onChangeLinkedDocument(null)
            return;
        }

        props.onChangeLinkedDocument({ tipoDoc: documentoAsociado, fechaMovimiento })
    }, [documentoAsociado, fechaMovimiento])

    useEffect(() => {
        fetchProveedores()
    }, [])

    const fetchProveedores = async () => {
        try {
            const response = await fetch(`/api/proveedores/list/`);
            const data = await response.json();
            const proveedores = data[1] || []
            setProveedores(proveedores.map(proveedor => ({
                ...proveedor,
                value: proveedor.IdProveedor + "-" + proveedor.Ruc,
                label: proveedor.NombreComercial
            })))
        } catch (error) {
            console.error('Error al cargar proveedores:', error)
            setProveedores([])
        }
    }

    const handleChangeFechaMovimiento = (e) => {
        const nuevaFecha = e.target.value
        setFechaMovimiento(nuevaFecha)
        if (props.onFechaChange) {
            props.onFechaChange(nuevaFecha)
        }
    }

    const handleChangeDocumentoAsociado = (e) => {
        setDocumentoAsociado(e.target.value)
        if (props.onDocumentoAsociadoChange) {
            props.onDocumentoAsociadoChange(e.target.value)
        }
    }

    const currentProveedor = useMemo(() => {
        if (!props.form?.IdProveedor || !props.form?.rucProveedor) return null
        return proveedores.find(x => x.value === props.form.IdProveedor + "-" + props.form.rucProveedor)
    }, [proveedores, props.form?.IdProveedor, props.form?.rucProveedor])

    return (
        <div className="">
            <div className="form-row">
                <div className="form-group col-12 col-sm-8">
                    <label htmlFor="IdTipoTransaccionAlmacen"><strong>Proveedor</strong></label>
                    <Select
                        defaultValue={currentProveedor}
                        options={proveedores}
                        onChange={e => props.handleChangeProveedor(e)}
                    />
                </div>

                <div className="form-group col-12 col-sm-4 d-flex justify-content-end">
                    <BotonAddProveedorDos
                        type="button"
                        name="BtnAddProveedor"
                        className="mr-2 botones-proveedor"
                        onClick={props.handleClickNuevoProveedor}
                        title="agregar proveedor"
                    />
                    <BotonSearchProveedorDos
                        type="button"
                        name="BtnAddProveedor"
                        className="botones-proveedor"
                        onClick={props.handleClickBuscarProveedor}
                        title="buscar proveedor"
                    />
                </div>
            </div>

            <div className="form-row">
                <div className="form-group col-12">
                    <label htmlFor="FechaMovimiento"><strong>Fecha Movimiento</strong></label>
                    <input
                        type="date"
                        value={fechaMovimiento}
                        className="form-control"
                        onChange={handleChangeFechaMovimiento}
                    />
                </div>

                <div className="form-group col-12">
                    <label htmlFor="IdDocumentoAsociado"><strong>Documento asociado</strong></label>
                    {tiposDocumentoAsociado ? (
                        <select
                            className="form-control"
                            id="IdDocumentoAsociado"
                            value={documentoAsociado}
                            onChange={handleChangeDocumentoAsociado}
                        >
                            <option value={UNDEFINED_DOC}>Seleccione...</option>
                            {tiposDocumentoAsociado.map(opcion => (
                                <option key={opcion.value} value={opcion.value}>
                                    {opcion.label}
                                </option>
                            ))}
                        </select>
                    ) : (
                        <input
                            type="text"
                            className="form-control"
                            id="IdDocumentoAsociado"
                            value={documentoAsociado}
                            onChange={handleChangeDocumentoAsociado}
                        />
                    )}
                </div>
            </div>
        </div>
    )
}

export default DatosMovimientoAlmacenSalida
