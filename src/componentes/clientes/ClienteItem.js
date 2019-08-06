import React from 'react'

function ClienteItem(props){
    return(
            <tr key={props.NroTipoDocumento}>
                <td>{props.NroTipoDocumento}</td>
                <td>{props.RazonSocial}</td>
                <td>
                    <a href="#" className="badge badge-light">Detalle</a>
                    <a href="#" className="badge badge-light">Eliminar</a>
                </td>
            </tr>
    )
}
export default ClienteItem
