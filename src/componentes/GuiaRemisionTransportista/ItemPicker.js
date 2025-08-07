import React, { useState, useEffect } from 'react';
import "../../pages/styles/SelectSearch.css";
import AsyncSelect from "react-select/async/dist/react-select.esm";

function ItemPicker({ onChange }) {
    const [items, setItems] = useState([]);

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