import React, { useState, useEffect } from 'react';
import "../../pages/styles/SelectSearch.css";
import AsyncSelect from "react-select/async/dist/react-select.esm";

function ItemPicker({ onChange }) {
    const [items, setItems] = useState([
        {
            value: 114,
            name: "P0000091-PRIMOR PREMIUM UNIDAD",
            label: "P0000091-PRIMOR PREMIUM UNIDAD",
            IdProducto: 91,
            NomPresentacion: null,
            TipoCambio: 1,
            Precio: 9,
            PrecioMenor: 9,
            PrecioCosto: 3.54,
            Abreviatura: "SOL",
            unidad_de_medida: "UNIDAD",
            tipo_de_afectacion_IGV: "Gravado - Operación Onerosa",
            tipo_de_existencia: "MERCADERÍAS",
            IdPresentacion: 114,
            IdUnidad: 58,
            presentacion_cod_barras: "123",
            producto_cod_barras: "123",
            precioCostoIgv: "4.177200",
            IdGrupoAfectacionIGV: 1,
            afectacionFree: "0",
            cantidad: 1,
            observacion: ""
        },
        {
            value: 115,
            name: "P0000092-ACEITE VEGETAL LITRO",
            label: "P0000092-ACEITE VEGETAL LITRO",
            IdProducto: 92,
            NomPresentacion: "Botella",
            TipoCambio: 1,
            Precio: 12,
            PrecioMenor: 11.5,
            PrecioCosto: 5.20,
            Abreviatura: "SOL",
            unidad_de_medida: "LITRO",
            tipo_de_afectacion_IGV: "Gravado - Operación Onerosa",
            tipo_de_existencia: "MERCADERÍAS",
            IdPresentacion: 115,
            IdUnidad: 59,
            presentacion_cod_barras: "456",
            producto_cod_barras: "456",
            precioCostoIgv: "6.136000",
            IdGrupoAfectacionIGV: 1,
            afectacionFree: "0",
            cantidad: 1,
            observacion: ""
        },
        {
            value: 116,
            name: "P0000093-ARROZ EXTRA 5KG",
            label: "P0000093-ARROZ EXTRA 5KG",
            IdProducto: 93,
            NomPresentacion: "Bolsa",
            TipoCambio: 1,
            Precio: 25,
            PrecioMenor: 24,
            PrecioCosto: 18.00,
            Abreviatura: "SOL",
            unidad_de_medida: "KILOGRAMO",
            tipo_de_afectacion_IGV: "Gravado - Operación Onerosa",
            tipo_de_existencia: "MERCADERÍAS",
            IdPresentacion: 116,
            IdUnidad: 60,
            presentacion_cod_barras: "789",
            producto_cod_barras: "789",
            precioCostoIgv: "21.240000",
            IdGrupoAfectacionIGV: 1,
            afectacionFree: "0",
            cantidad: 1,
            observacion: ""
        }
    ]);

    useEffect(() => {
        onChange(items);
    }, [items]);

    const [selectedItem, setSelectedItem] = useState(null);

    const onAddItem = () => {
        if (selectedItem) {
            const newItem = {
                ...selectedItem,
                cantidad: 1,
                observacion: ""
            };
            setItems([...items, newItem]);
            setSelectedItem(null);
        }
    }

    const onChooseItem = (e) => {
        debugger
        setSelectedItem(e);
    }

    const searchProducts = (search) => {
        return new Promise((resolve, reject) => {
            fetch(`/api/ordenescompra/listprod/382?search=${search}`)
                .then(r => r.json())
                .then(prods => {
                    resolve(prods)
                })
                .catch(reject)
        })
    }

    return (
        <div>
            <div className="caja-fondo-blanco-m-2">
                <b className="pt-3 mb-3">Buscar Producto </b> <br />
                <div className="input__Almacen">
                    <AsyncSelect
                        loadOptions={searchProducts}
                        value={selectedItem}
                        onChange={onChooseItem}
                        className="select-search-box"
                        placeholder="Buscar Producto"
                    />
                    <div className='seccion-btn-verde-mfp'>
                        <button onClick={onAddItem}
                            className="ml-2 mr-2 btn-verde-mfp "
                            name="docOrigen" type="button">
                            <span>AGREGAR</span>
                        </button>
                    </div>
                </div>
            </div>
            <table className="table table-hover text-center">
                <thead className="text-center bg-dark text-white">
                    <tr>
                        <th className="col-1">#</th>
                        <th className="col-6">Nombre</th>
                        <th className="col-1">Cantidad</th>
                        <th className="col-2">Observación</th>
                        <th className="col-1">Acción</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((item, index) => (
                        <tr key={item.value}>
                            <td>{index + 1}</td>
                            <td>{item.name}</td>
                            <td>
                                <input type="number" className="form-control form-control-sm input__linea" value={item.cantidad} onChange={(e) => setItems(items.map(i => i.value === item.value ? { ...i, cantidad: e.target.value } : i))} />
                            </td>
                            <td>
                                <input type="text" className="form-control form-control-sm input__linea" value={item.observacion} onChange={(e) => setItems(items.map(i => i.value === item.value ? { ...i, observacion: e.target.value } : i))} />
                            </td>
                            <td>
                                <button className="btn btn-danger" onClick={() => setItems(items.filter(i => i.value !== item.value))}><i className="fa fa-trash"></i></button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ItemPicker;