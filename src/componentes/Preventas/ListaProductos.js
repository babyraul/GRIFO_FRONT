import React from "react";

class ListaProductos extends React.Component{
    render(){
        return(
            <React.Fragment>
                <table className="table table-hover">
                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Precio</th>
                            <th>Stock</th>
                        </tr>
                    </thead>
                    <tbody>
                    {
                        this.props.listaProductos.map(producto=>{
                            return(
                                <tr key="{producto.IdStock}">
                                    <td onClick={()=>this.props.AddProductoInList(producto)} style={{fontSize:"14px"}}>
                                        {producto.NombreProducto}  {producto.NombrePresentacion}
                                    </td>
                                    <td onClick={()=>this.props.AddProductoInList(producto)} bgcolor="#2E60FA">
                                        <div style={{ color: 'white',textAlign:"end"}}>
                                            {producto.Precio.toLocaleString('en-GB', { minimumFractionDigits:2, maximumFractionDigits: 2 })}
                                        </div>
                                    </td>
                                    {
                                        /***SI EL STOCK DISPONIBLE ES MAYOR AL STOCK MINIMO,***** 
                                         * *************LA CELDA SE MUESTRA GRIS************    */
                                        (this.props.StockDisponible(producto) > producto.StockMinimo) ?
                                        <td onClick={()=>this.props.AddProductoInList(producto)} bgcolor="#BBBBBB">
                                            <div style={{ textAlign:"end" }}>
                                                {this.props.StockDisponible(producto).toLocaleString('en-GB', { minimumFractionDigits:2, maximumFractionDigits: 2 })}
                                            </div>
                                        </td> :
                                        /* ******SI ES MENOR, LA CELDA SE MUESTRA ROJIZA ******* */
                                        <td onClick={()=>this.props.AddProductoInList(producto)} bgcolor="#FFCCCC">
                                            <div style={{ textAlign:"end" }}>
                                                {this.props.StockDisponible(producto).toLocaleString('en-GB', { minimumFractionDigits:2, maximumFractionDigits: 2 })}
                                            </div>
                                        </td>
                                    }
                                </tr>
                            )
                        })
                    }
                    </tbody>
                </table>
            </React.Fragment>
        )
    }
}

export default ListaProductos;