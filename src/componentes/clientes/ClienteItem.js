import React from 'react'
import Modal from './ClienteModal'

function ClienteItem(props){
    return(
            <tr key={props.item.IdCliente}>
                <td align="left">{props.item.NroTipoDocumento}</td>
                <td align="left">{props.item.NombreCliente}</td>
                <td align="left">{props.item.Direccion}</td>
                <td align="left">{props.item.Telefono}</td>
                <td align="left">{props.item.Celular}</td>
                <td align="center">
                    <a href={`/cliente/${props.item.IdCliente}/editar`} className="badge badge-light">Ver Detalle</a>
                    <a href="#" className="badge badge-light">Eliminar</a>
                </td>
                <Modal isOpen={true} />
            </tr>
    )
}
export default ClienteItem
