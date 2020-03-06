import React from "react";


function selectAlmacenes(props){

    return (
        <div width="200px">
            <label>Almacenes:</label>
            <select className="selectpicker form-control" onChange={props.onChange}  >
                {props.data.map(item =>{
                    return(
                        <option  key={item.IdAlmacen} value={item.IdAlmacen}>{item.Nombre}</option>
                    )
                })}
            </select>
        </div>
    )
}

export default selectAlmacenes