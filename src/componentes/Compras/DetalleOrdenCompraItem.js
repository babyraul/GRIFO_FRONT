import React from 'react'
// import Modal from './ClienteModal'
import { BotonDelete } from '../Plantillas/Botones'

function DetalleOrdenCompraItem(props){
    return(
            <tr key={props.item.IdDetalleOC}>
                <td align="left">{props.item.Codigo}</td>
                <td align="left">{props.item.NomProducto}</td>
                <td align="left">{props.item.NomUnidad}</td>
                <td align="left">{props.item.PrecioReferencial}</td>
                <td align="left">{props.item.Cantidad}</td>
                <td align="left">{props.item.Total}</td>
                <td align="center">
                    <BotonDelete/>
                </td>
            </tr>
    )
}
export default DetalleOrdenCompraItem