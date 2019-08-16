import React from 'react'
import Cliente from './ClienteItem'

function ClientesLista (props){
    const filterClientes = props.filterClientes.map(item=>{
        return <Cliente 
            IdCliente ={item.IdCliente}
            NroTipoDocumento={item.NroTipoDocumento}
            RazonSocial={item.RazonSocial}
            NombreComercial={item.NombreComercial}
            Direccion={item.Direccion}
            Telefono={item.Telefono}
            Celular={item.Celular}

         />
    })
    ;
    

    return (       
                <div className="row p-2">
                    <div className="col s8">
                        <table className="table">
                            <thead className="thead-dark">
                                <tr>
                                    <th scope="col">RUC</th>
                                    <th scope="col">Razon Social</th>
                                    <th scope="col">Nombre Comercial</th>
                                    <th scope="col">Dirección</th>
                                    <th scope="col">Telefono</th>
                                    <th scope="col">Celular</th>
                                    <th  className="text-center">Acción</th>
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