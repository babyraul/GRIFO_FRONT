
export function FindPrecioMenor(listaProducto,item){
    const findItemPrecioMenor= listaProducto.find( findItem =>{    
        return (findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
            && findItem.IdPrecioPlantilla==2)
    })
    if (findItemPrecioMenor && findItemPrecioMenor.Precio) {
       return (findItemPrecioMenor.Precio) 
    }else{
        return 0
    }
}

export function FindPrecioEspecial(listaProducto,item){
    const findItemPrecioEspecial= listaProducto.find( findItem =>{    
        return (findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
            && findItem.IdPrecioPlantilla==6)
    })
    if (findItemPrecioEspecial && findItemPrecioEspecial.Precio) {
       return (findItemPrecioEspecial.Precio) 
    }else{
        return 0
    }
}

export function FindPrecioFamiliar(listaProducto,item){
    const findItemPrecioFamiliar= listaProducto.find( findItem =>{    
        return (findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
            && findItem.IdPrecioPlantilla==5)
    })
    if (findItemPrecioFamiliar && findItemPrecioFamiliar.Precio) {
       return (findItemPrecioFamiliar.Precio) 
    }else{
        return 0
    }
}

export function GetPrecioCosto(listaProducto,item){
    const findItemPrecioCosto= listaProducto.find( findItem =>{    
        return (findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
            && findItem.IdPrecioPlantilla==1)
    })
    if (findItemPrecioCosto && findItemPrecioCosto.Precio) {
        return (findItemPrecioCosto.Precio) 
     }else{
         return 0
     }
}

export function FindPrecioPorMayor(listaProducto,item){
    const findItemPrecioPorMenor= listaProducto.find( findItem =>{    
        return(findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
            && findItem.IdPrecioPlantilla==2)
    })
    const findItemPrecioPorMayor= listaProducto.find( findItem =>{    
        return(findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
            && findItem.IdPrecioPlantilla==3)
    })
    if (findItemPrecioPorMayor && item.Cantidad>=findItemPrecioPorMayor.CantidadPrecio 
            && findItemPrecioPorMayor.CantidadPrecio != 0) {
        item.Precio=findItemPrecioPorMayor.Precio
        item.PrecioVenta=findItemPrecioPorMayor.Precio

    }else{
        item.Precio=findItemPrecioPorMenor.Precio
        item.PrecioVenta=findItemPrecioPorMenor.Precio
    }
}