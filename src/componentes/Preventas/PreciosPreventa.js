import {PRECIO_MENOR, PRECIO_ESPECIAL, PRECIO_FAMILIAR, PRECIO_COSTO, PRECIO_MAYOR} from "../../Global"

export function FindPrecioMenor(listaProducto, item) {
    const findItemPrecioMenor = listaProducto.find(findItem => {
        return (findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
            && findItem.IdPrecioPlantilla === PRECIO_MENOR)
    })
    if (findItemPrecioMenor && findItemPrecioMenor.Precio) {
        return (findItemPrecioMenor.Precio)
    } else {
        return 0
    }
}

export function FindPrecioUnitario(listaProducto, item, precioSelected) {

    let findItemPrecioUnitario = 0

    switch (precioSelected) {
        case "Menor/Lista":
            findItemPrecioUnitario = listaProducto.find(findItem => {
                return (findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
                    && findItem.IdPrecioPlantilla === PRECIO_MENOR)
            })
            if (findItemPrecioUnitario && findItemPrecioUnitario.ValorUnitario) {
                return (findItemPrecioUnitario.ValorUnitario)
            } else {
                return 0
            }
        case "Familiar":
            findItemPrecioUnitario = listaProducto.find(findItem => {
                return (findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
                    && findItem.IdPrecioPlantilla === PRECIO_FAMILIAR)
            })
            if (findItemPrecioUnitario && findItemPrecioUnitario.ValorUnitario) {
                return (findItemPrecioUnitario.ValorUnitario)
            } else {
                return 0
            }
        case "Especial":
            findItemPrecioUnitario = listaProducto.find(findItem => {
                return (findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
                    && findItem.IdPrecioPlantilla === PRECIO_ESPECIAL)
            })
            if (findItemPrecioUnitario && findItemPrecioUnitario.ValorUnitario) {
                return (findItemPrecioUnitario.ValorUnitario)
            } else {
                return 0
            }
        case "Mayor": {
            findItemPrecioUnitario = listaProducto.find(findItem => {
                return (findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
                    && findItem.IdPrecioPlantilla === PRECIO_MAYOR)
            })
            if (findItemPrecioUnitario && findItemPrecioUnitario.ValorUnitario) {
                return (findItemPrecioUnitario.ValorUnitario)
            } else {
                return 0
            }
        }
    }

    return (findItemPrecioUnitario)

}

export function FindPrecioEspecial(listaProducto, item) {
    const findItemPrecioEspecial = listaProducto.find(findItem => {
        return (findItem.IdStock === item.IdStock && findItem.IdPresentacion === item.IdPresentacion
            && findItem.IdPrecioPlantilla === PRECIO_ESPECIAL)
    })
    if (findItemPrecioEspecial && findItemPrecioEspecial.Precio) {
        return (findItemPrecioEspecial.Precio)
    } else {
        return 0
    }
}

export function FindPrecioFamiliar(listaProducto, item) {
    const findItemPrecioFamiliar = listaProducto.find(findItem => {
        return (findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
            && findItem.IdPrecioPlantilla === PRECIO_FAMILIAR)
    })
    if (findItemPrecioFamiliar && findItemPrecioFamiliar.Precio) {
        return (findItemPrecioFamiliar.Precio)
    } else {
        return 0
    }
}

export function GetPrecioCosto(listaProducto, item) {
    const findItemPrecioCosto = listaProducto.find(findItem => {
        return (findItem.IdStock == item.IdStock && findItem.IdPresentacion == item.IdPresentacion
            && findItem.IdPrecioPlantilla === PRECIO_COSTO)
    })
    if (findItemPrecioCosto && findItemPrecioCosto.Precio) {
        return (findItemPrecioCosto.Precio)
    } else {
        return 0
    }
}

export function FindPrecioPorMayor(listaProducto, item) {
    const findItemPrecioPorMenor = listaProducto.find(findItem => {
        return (findItem.IdStock === item.IdStock && findItem.IdPresentacion === item.IdPresentacion
            && findItem.IdPrecioPlantilla === PRECIO_MENOR)
    })
    const findItemPrecioPorMayor = listaProducto.find(findItem => {
        return (findItem.IdStock === item.IdStock && findItem.IdPresentacion === item.IdPresentacion
            && findItem.IdPrecioPlantilla === PRECIO_MAYOR)
    })
    if (findItemPrecioPorMayor && item.Cantidad >= findItemPrecioPorMayor.CantidadPrecio
        && findItemPrecioPorMayor.CantidadPrecio !== 0) {
        item.Precio = findItemPrecioPorMayor.Precio
        item.PrecioVenta = findItemPrecioPorMayor.Precio
        item.ValorUnitario = findItemPrecioPorMayor.ValorUnitario

    } else {
        item.Precio = findItemPrecioPorMenor.Precio
        item.PrecioVenta = findItemPrecioPorMenor.Precio
        item.ValorUnitario = findItemPrecioPorMenor.ValorUnitario
    }
}


export function getPrecioPorMayor(listaProducto, item) {
    const precioMayor = listaProducto.find(findItem => {
        return (findItem.IdStock === item.IdStock && findItem.IdPresentacion === item.IdPresentacion
            && findItem.IdPrecioPlantilla === PRECIO_MAYOR)
    })
    if (precioMayor && precioMayor.Precio) {
        return (precioMayor.Precio)
    } else {
        return 0
    }
}
