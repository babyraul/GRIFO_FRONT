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

export function FindPrecioUnitario(prods, item, precioSelected) {
    let findItemPrecioUnitario = 0
    let precios = item.precios;

    switch (precioSelected) {
        case "Menor/Lista":
            findItemPrecioUnitario = precios.find(findItem => {
                return (findItem.IdPrecioPlantilla === PRECIO_MENOR)
            })
            if (findItemPrecioUnitario && findItemPrecioUnitario.Precio) {
                return (findItemPrecioUnitario.Precio)
            } else {
                return 0
            }
        case "Familiar":
            findItemPrecioUnitario = precios.find(findItem => {
                return (findItem.IdPrecioPlantilla === PRECIO_FAMILIAR)
            })
            if (findItemPrecioUnitario && findItemPrecioUnitario.Precio) {
                return (findItemPrecioUnitario.Precio)
            } else {
                return 0
            }
        case "Especial":
            findItemPrecioUnitario = precios.find(findItem => {
                return (findItem.IdPrecioPlantilla === PRECIO_ESPECIAL)
            })
            if (findItemPrecioUnitario && findItemPrecioUnitario.Precio) {
                return (findItemPrecioUnitario.Precio)
            } else {
                return 0
            }
        case "Mayor": {
            findItemPrecioUnitario = precios.find(findItem => {
                return (findItem.IdPrecioPlantilla === PRECIO_MAYOR)
            })
            if (findItemPrecioUnitario && findItemPrecioUnitario.Precio) {
                return (findItemPrecioUnitario.Precio)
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
        return (findItem.IdStock === item.IdStock && findItem.IdPresentacion === item.IdPresentacion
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
        return (findItem.IdStock === item.IdStock && findItem.IdPresentacion === item.IdPresentacion
            && findItem.IdPrecioPlantilla === PRECIO_COSTO)
    })
    if (findItemPrecioCosto && findItemPrecioCosto.Precio) {
        return (findItemPrecioCosto.Precio)
    } else {
        return 0
    }
}

export function FindPrecioPorMayor(listaProducto, item) {
    const findItemPrecioPorMenor = item.precios.find(findItem => {
        return (findItem.IdPrecioPlantilla === PRECIO_MENOR)
    })
    const findItemPrecioPorMayor = item.precios.find(findItem => {
        return (findItem.IdPrecioPlantilla === PRECIO_MAYOR)
    })
    if (findItemPrecioPorMayor && item.Cantidad >= findItemPrecioPorMayor.CantidadPrecio
        && findItemPrecioPorMayor.CantidadPrecio !== 0) {
        item.Precio = findItemPrecioPorMayor.Precio
        item.PrecioVenta = findItemPrecioPorMayor.Precio

    } else {
        item.Precio = findItemPrecioPorMenor.Precio
        item.PrecioVenta = findItemPrecioPorMenor.Precio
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
