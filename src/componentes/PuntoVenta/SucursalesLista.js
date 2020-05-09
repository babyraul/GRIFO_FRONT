import React from 'react'

function SucursalesLista(props){
    // debugger
    console.log(props.disabled)
    return(
        <div>
            <select
                required
                className="form-control"
                aria-haspopup="true"
                name="sucursal"
                id={props.id}
                onChange={props.SucursalChange} 
                disabled={props.disabled || props.disabled === true ? false : true}
            >
                <option>Seleccionar Sucursal...</option>
                {props.dataSucursales.map(sucursal => {
                  return (
                    <option
                      key={sucursal.IdSucursal}
                      value={sucursal.IdSucursal}
                      title={sucursal.Nombre}
                      selected={props.id === parseInt(sucursal.IdSucursal) ? true : false}
                    >
                      {sucursal.Nombre}
                    </option>
                  );
                })}
            </select>
        </div>

    )
}
export default SucursalesLista