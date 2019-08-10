import React from 'react'

function ClienteItem(props){
    return(
            <tr key={props.IdCliente}>
                <td>{props.NroTipoDocumento}</td>
                <td>{props.RazonSocial}</td>
                <td>{props.NombreComercial}</td>
                <td>
                    <a href={`/cliente/${props.IdCliente}/editar`} className="badge badge-light">Ver Detalle</a>
                    <a href="#" className="badge badge-light">Eliminar</a>
                </td>
            </tr>
    )
}
export default ClienteItem
