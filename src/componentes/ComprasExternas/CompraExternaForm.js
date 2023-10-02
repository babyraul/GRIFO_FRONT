import React, { useState, useEffect } from "react";
import ProveedorForm from "./ProveedorForm";
import moment from "moment";
import AsyncSelect from 'react-select/async';
import { REGISTRAR_ACTION, EDITAR_ACTION } from './constants';


const DEFAULT_DETAIL = {
  idProducto: null,
  idUnidad: null,
  idPresentacion: null,
  cantidad: 0.0,
  precio: 0.0,
  precioCostoIgv: 0.0,
  flete: 0.0,
};

function ListaItemsForm(props) {
  const [isLoading, setIsLoading] = useState(false);
  const [items, setItems] = useState([]);
  const [detail, setDetail] = useState({ ...DEFAULT_DETAIL });

  const removeItem = async () => {
    try {
      const response = await fetch(`/api/comprasexternas/item/${props.compraExternaId}/detalles`, {
        method: 'DELETE'
      });

      console.log({ response })
    } catch(e) {
      console.error(e)
    }
  };

  const fetchItems = async () => {
    try {
      const response = await fetch(`/api/comprasexternas/item/${props.compraExternaId}/detalles`);
      const data = await response.json();

      console.table(data);
    } catch (e) {
      console.error(e)
    }
  };

  const searchProducts = (search) => {
    const { idTipoDocumentoAsociado } = props.compraExterna;

    return new Promise((resolve, reject) => {

      const tipoDoc = props.tipoDocumentos.find(x => x.IdTipoDocumentoSunat == idTipoDocumentoAsociado);

      if (!tipoDoc) {
        resolve([]);

        return;
      }

      fetch(
        `/api/ordenescompra/listprod/382?tipoDoc=${tipoDoc.Codigo}&search=${search}`
      )
        .then((r) => r.json())
        .then((prods) => resolve(prods))
        .catch(reject);
    });
  };

  const onAddItem = async () => {
    try {
      const response = await fetch(`/api/comprasexternas/item/${props.compraExternaId}/detalles`, {
        method: 'POST',
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          idProducto: detail.idProducto,
          idPresentacion: detail.idPresentacion,
          idUnidad: detail.idUnidad,
          cantidad: detail.cantidad,
          precio: detail.precio,
          total: detail.total,
          precioUnidadDolar: detail.precio,
          flete: detail.flete
        })
      });

      const data = await response.json();

      await fetchItems();

      console.log(data)
    } catch(e) {
      console.error(e)
    }
  }

  return (
    <div className="row">
      <div className="form-row col-12">
        <div className="form-group col-9">
          <label className="">Buscar producto</label>
          <AsyncSelect
            isClearable={true}
            onChange={(e) =>
              setDetail({
                ...detail,
                idProducto: e.IdProducto,
                idUnidad: e.IdUnidad,
                idPresentacion: e.IdPresentacion,
                precio: e.PrecioCosto,
                precioCostoIgv: e.precioCostoIgv,
              })
            }
            value={detail.idProducto}
            getOptionValue={(x) => x.idProducto}
            loadOptions={searchProducts}
          />
        </div>
        <div className="col-3 mt-3">
          <button type="button" className="btn btn-info">
            Registrar producto
          </button>
        </div>
      </div>

      <div className="form-group col-12">
        <label className="font-weight-bold" htmlFor="documentoSerie">
          Precio Costo sin IGV
        </label>
        <input
          type="number"
          value={detail.precioCosto}
          className="form-control"
          onChange={(e) =>
            setDetail({ ...detail, precioCosto: e.target.value })
          }
        />
      </div>

      <div className="form-group col-12">
        <label className="font-weight-bold" htmlFor="documentoSerie">
          Cantidad
        </label>
        <input
          type="number"
          value={detail.cantidad}
          className="form-control"
          onChange={(e) => setDetail({ ...detail, cantidad: e.target.value })}
        />
      </div>

      <div className="form-group col-12">
        <label className="font-weight-bold" htmlFor="documentoSerie">
          Tipo de transaccion
        </label>
        <select className="form-control" id="tipoMovimient">
          <option>-- SELECCIONAR --</option>
        </select>
      </div>

      <div className="col-12 d-flex justify-content-end">
        <button type="button" className="btn btn-success" onClick={() => onAddItem()}>
          Agregar item
        </button>
      </div>

      <div className="col-12">
        <h1>Table...</h1>
      </div>
    </div>
  );
}

export default function CompraExternaForm(props) {
  const TABS = ["datos-proveedor", "lista-items"];

  const [payload, setPayload] = useState({
    idProveedor: undefined,
    fechaMovimiento: new Date(),
    idTipoDocumentoAsociado: "",
    documentoAsociadoSerie: "",
    documentoAsociadoNumero: "",
    tipoCambio: 0,
    total: 0,
    glosa: "",
  });
  const [currentId, setCurrentId] = useState(undefined);
  const [currentTab, setCurrentTab] = useState("datos-proveedor");
  const [tipoDocumentos, setTipoDocumentos] = useState([]);
  const [hasError, setHasError] = useState(false);
  const [listItemsAvailable, setListItemsAvailable] = useState(false);

  useEffect(() => {
    if (props?.currentId === undefined) {
      return;
    }

    setCurrentId(props.currentId);
    setListItemsAvailable(true);


    const fetchCurrentCompraExterna = async () => {
      try {
        const response = await fetch(`/api/comprasexternas/items/${props.currentId}`);
        const [estado, [compraExterna, ]] = await response.json();

        setPayload({
          idProveedor: compraExterna.IdProveedor,
          fechaMovimiento: compraExterna.FechaMovimiento.split(" ")[0],
          idTipoDocumentoAsociado: compraExterna.IdTipoDocumentoSunat,
          documentoAsociadoSerie: compraExterna.NroDocumentoSunat.split("-")[0],
          documentoAsociadoNumero: +(compraExterna.NroDocumentoSunat.split("-")[1]),
          tipoCambio: compraExterna.tipoCambio,
          total: 0,
          glosa: compraExterna.Glosa,
        });

        console.log(compraExterna)
      } catch (e) {
        console.error(e)
      }
    }

    fetchCurrentCompraExterna();
  }, [])

  useEffect(() => {
    const fetchTipoDocumentos = async () => {
      try {
        // TODO: Get current store
        const response = await fetch(`/api/movimientosalmacen/tipo-docs/1/3`);
        const data = await response.json();

        if (Array.isArray(data)) {
          setTipoDocumentos([...data]);
        }
      } catch (e) {
        setHasError(true);
        console.error(e);
      }
    };

    fetchTipoDocumentos();
  }, []);

  useEffect(() => {
    if (currentId != props.currentId && typeof props.onChangeCurrentId === 'function') {
      props.onChangeCurrentId(currentId);
    }
  }, [currentId]);

  const onCancel = () => {};

  const onRegister = async () => {
    try {
      const response = await fetch("/api/comprasexternas/add", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          idProveedor: payload.idProveedor,
          fechaRegistro: moment(new Date()).format("YYYY-MM-DD HH:mm"),
          fechaMovimiento: `${moment(payload.fechaMovimiento).format(
            "YYYY-MM-DD"
          )} ${moment(new Date()).format("HH:mm")}`,
          idTipoDocumentoAsociado: payload.idTipoDocumentoAsociado,
          documentoAsociadoSerie: payload.documentoAsociadoSerie,
          documentoAsociadoNumero: payload.documentoAsociadoNumero,
          tipoCambio: payload.tipoCambio,
          total: payload.total,
          glosa: payload.glosa,
        }),
      });

      if (!response.ok) {
        throw new Error("No se pudo registrar la compra correctamente");
      }

      const data = await response.json();

      const [[[{ estado }]]] = data;

      console.log({ estado });

      if (typeof estado === "string") {
        setCurrentId(estado);
        setListItemsAvailable(true);
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <>
      <hr width="1080px" />
      <ul className="nav nav-tabs" id="pills-tab" role="tablist">
        <li className="nav-item">
          <a
            className={`nav-link ${
              currentTab === "datos-proveedor" ? "active" : ""
            }`}
            id="datos-proveedor-tab"
            data-toggle="tab"
            href="#datos-proveedor"
            role="tab"
            aria-controls="datos-proveedor"
            onClick={() => setCurrentTab("datos-proveedor")}
          >
            Datos compra externa
          </a>
        </li>
        <li className="nav-item">
          <a
            className={`nav-link ${
              currentTab === "lista-items" ? "active" : ""
            } ${!listItemsAvailable ? "disabled" : ""}`}
            id="lista-items-tab"
            data-toggle="tab"
            href="#lista-items"
            role="tab"
            aria-controls="lista-items"
            onClick={() => setCurrentTab("lista-items")}
          >
            Lista de items
          </a>
        </li>
      </ul>

      <div className="tab-content container" id="pills-tabContent">
        <div
          className={`tab-pane fade ${
            currentTab === "datos-proveedor" ? "show active" : ""
          }`}
          id="datos-proveedor"
          role="tabpanel"
          aria-labelledby="datos-proveedor-tab"
        >
          <div className="row mt-3">
            <div className="col-12">
              <ProveedorForm
                currentId={payload.idProveedor}
                onChange={(e) => setPayload({ ...payload, idProveedor: e })}
              />
            </div>
            <div className="form-group col-12">
              <label className="font-weight-bold" htmlFor="fechaMovimiento">
                Fecha Movimiento
              </label>
              <input
                type="date"
                value={moment(payload.fechaMovimiento).format("YYYY-MM-DD")}
                className="form-control"
                onChange={(e) =>
                  setPayload({ ...payload, fechaMovimiento: e.target.value })
                }
              />
            </div>
            <div className="form-group col-12">
              <label className="font-weight-bold" htmlFor="documentoAsociado">
                Documento asociado
              </label>
              <select
                className="form-control"
                value={payload.idTipoDocumentoAsociado}
                onChange={(e) =>
                  setPayload({
                    ...payload,
                    idTipoDocumentoAsociado: e.target.value,
                  })
                }
                id="documentoAsociado"
              >
                {tipoDocumentos.map((item) => {
                  return (
                    <option
                      key={item.IdTipoDocumentoSunat}
                      value={item.IdTipoDocumentoSunat}
                      title={item.Descripcion}
                    >{`0${item.Codigo} ${item.Descripcion}`}</option>
                  );
                })}
              </select>
            </div>
            <div className="form-group col-12">
              <label className="font-weight-bold" htmlFor="documentoSerie">
                Serie
              </label>
              <input
                type="text"
                value={payload.documentoAsociadoSerie}
                className="form-control"
                onChange={(e) =>
                  setPayload({
                    ...payload,
                    documentoAsociadoSerie: e.target.value,
                  })
                }
              />
            </div>
            <div className="form-group col-12">
              <label className="font-weight-bold" htmlFor="documentoNumero">
                Nro Documento
              </label>
              <input
                type="text"
                value={payload.documentoAsociadoNumero}
                className="form-control"
                onChange={(e) =>
                  setPayload({
                    ...payload,
                    documentoAsociadoNumero: e.target.value,
                  })
                }
              />
            </div>

            <div className="form-group col-12">
              <label className="font-weight-bold" htmlFor="tipoCambio">
                Tipo de cambio
              </label>
              <input
                type="number"
                value={payload.tipoCambio}
                className="form-control"
                onChange={(e) =>
                  setPayload({
                    ...payload,
                    tipoCambio: e.target.value,
                  })
                }
              />
            </div>

            <div className="form-group col-12">
              <label className="font-weight-bold" htmlFor="total">
                Total
              </label>
              <input
                type="number"
                value={payload.total}
                className="form-control"
                onChange={(e) =>
                  setPayload({
                    ...payload,
                    total: e.target.value,
                  })
                }
              />
            </div>

            <div className="form-group col-12">
              <label className="font-weight-bold" htmlFor="glosa">
                Glosa
              </label>
              <textarea
                className="form-control"
                ccols="3"
                value={payload.glosa}
                onChange={(e) =>
                  setPayload({ ...payload, glosa: e.target.value })
                }
              ></textarea>
            </div>

            <div className="col-12 d-flex justify-content-center">
              <button
                type="button"
                className="btn btn-secondary mx-2"
                onClick={() => onCancel()}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="btn btn-info mx-2"
                onClick={() => onRegister()}
              >
                Registrar compra
              </button>
            </div>
          </div>
        </div>
        <div
          className={`tab-pane fade ${
            currentTab === "lista-items" ? "show active" : ""
          }`}
          id="lista-items"
          role="tabpanel"
          aria-labelledby="lista-items-tab"
        >
          <div className="mt-3">
            <ListaItemsForm compraExternaId={currentId} tipoDocumentos={[...tipoDocumentos]} compraExterna={payload}/>
          </div>
        </div>
      </div>
    </>
  );
}
