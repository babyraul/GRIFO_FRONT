import React, { useState, useEffect } from "react";
import "./SelectedProductVIewer.css"
import { calcularTotales, decimalAdjust } from "../../Global";

function ListaProductos() {  
  const [items, setItems] = useState([]);
  const [totales, setTotales] = useState({});

  useEffect(() => {
    const channel = new BroadcastChannel("mfp-productos-seleccionados");

    channel.onmessage = (e) => {
        const data = e.data;

        if (!Array.isArray(data)) {
            return;
        }

        setItems(data);
        setTotales(calcularTotales(data));
    }

    return () => channel.close();
  }, [])

  return (
    <div className='main'>
      <section className="section-rigth2">
          <div className="fijado">
              <span className='cantidad'>CANTIDAD</span>
              <span className='precio'>PRECIO</span>
              <span className='total'>TOTAL</span>
          </div>
          <div className="productos-promo-scroll2">
              <div className="lista-producto-promo-general2">
                {items.map((det, index) => (
                  <div className="lista-producto-promo-content3" key={index}>
                      <div className="nombre-prunitario3">
                          <strong className="nombre-producto3">{`${det.descripcion} ${det.unidadMedida}`}</strong>
                          <div className="detalles-producto3">
                              <p className="cantidad-producto3">{det.Cantidad}</p>
                              <p className="precio-producto3">{`${det.moneda} ${det.PrecioVenta}`}</p>
                              <p className="stock-producto3">{decimalAdjust('round', det.Total, -2)}</p>
                          </div>
                      </div>
                  </div>
                ))}
              </div>
          </div>
      </section>
      <footer className='footer2'>
        {
            'totalRedondeado' in totales && <div className='seccion2-footer'>
                <span className='sub__total'>S/. {totales.totalRedondeado}</span>
            </div>
        }
      </footer>
    </div>
  );
}

export default ListaProductos;