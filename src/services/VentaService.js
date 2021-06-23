import {cfetch} from "../helpers/wrappers";

export default class VentaService {

    async restarStock(data) {
        const config = {
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                idRegistroVenta: data.IdRegistroVenta,
                observacion: "Anulación del comprobante: " + data.Serie + " - " + data.NumeroComprobante
            }),
            method: "POST",
            url: "/api/configFactElectronica/restore-stock-money"
        }
        return await cfetch(config)
    }
}
