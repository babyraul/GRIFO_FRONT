import React from 'react'
import Cliente from './ClienteItem'

function ClientesLista (props){
    const filterClientes = props.filterClientes.map(item=>{
        return <Cliente 
            IdCliente ={item.IdCliente}
            NroTipoDocumento={item.NroTipoDocumento}
            RazonSocial={item.RazonSocial}
            NombreComercial={item.NombreComercial}
         />
    })
    ;
    

    return (       
                <div className="row">
                    <div className="col s8">
                        <table className="table">
                            <thead className="thead-dark">
                                <tr>
                                    <th scope="col">RUC</th>
                                    <th scope="col">Razon Social</th>
                                    <th scope="col">Nombre Comercial</th>
                                    <th  align="center">Acción</th>
                                </tr>
                            </thead>
                            <tbody>
                                { filterClientes }
                            </tbody>
                        </table>
                    </div>
                </div>
            );
}
export default ClientesLista