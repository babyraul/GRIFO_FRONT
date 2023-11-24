import React from "react";
import Modal from "../clientes/ClienteModal";


export default function (props) {

    const agregarPago = () => {
        if (pagos.find(x => x === 0)) {
            return;
        }

        setPagos([...pagos, 0])
    }

    const onUpdatePago = (e, index) => {
        const current = [...pagos];
        current[index] = e.target.value;
        setPagos([...current]);
    }

    const guardarPagos = async () => {
        await fetch("/api/pagos/vale/new", {
            body: JSON.stringify({
                "DetallesPagos": pagos.map(p => [
                    venta.IdRegistroVenta,
                    PEDIDO,
                    Number(p),
                    "PAGADO",
                    null,
                    moment(new Date()).format("YYYY-MM-DD"),
                    true,
                    null
                ])
            }),
            method: "POST",
            headers: {...defaultPostHeaders()},
        });

        const ventaCalculada = getVentaCalculada(preventaDb, detallesPreventaDb);

        await fetch("/api/ventas/detalles/vales/new", {
            body: JSON.stringify({
                "Items": ventaCalculada.Items.map(detalle => [
                    venta.IdRegistroVenta,
                    detalle.IdStock,
                    detalle.Cantidad,
                    detalle.PrecioReferencial,
                    detalle.PrecioVenta,
                    detalle.IdAfectacionIgv,
                    detalle.IdPresentacion,
                    detalle.Total,
                    detalle.Descuento,
                    detalle.TipoCambio,
                    detalle.ISC,
                    detalle.IGV,
                    detalle.ICBPER,
                    detalle.IVAP,
                    detalle.TasaISC,
                    detalle.ValorUnitario,
                    detalle.DescuentoSI,
                    detalle.Gratuito,
                ])
            }),
            method: "POST",
            headers: {...defaultPostHeaders()},
        })

        await fetch(`/api/vales/get/${venta.IdRegistroVenta}`);
        await fetch(`/api/vales/detalles/${venta.IdRegistroVenta}`);
    }
    
    return <>
        <Modal isOpen={true} title="Gestionar pedido">
            <hr width="1080px" className="border-0" />
            <h1>Gestionar pedido {props.pedidoId}</h1>
        </Modal>
    </>
}
