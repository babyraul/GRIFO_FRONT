import React from 'react';
import {loadLogoByRUC, loadImagePublic} from '../../../helpers/funcionesGlobales';


function OC (props) {
    
    return(
        <div className="card" >
            <div className="card-header  bg-transparent">
                <div className="row">
                    <div className="col align-self-start">
                        Imagen
                    </div>
                    <div className="col">
                        Datos Empresa
                    </div>
                </div>
            </div>

            <div className="card-body">
                <div className="row">
                    <div className="col align-self-start">
                            datos proveedor
                    </div>
                    <div className="col align-self-end">
                            RUC + Nro OC
                    </div>

                </div>
                <div className="row">
                    <div className="col">
                        datos de la OC
                    </div>
                </div>
                <div className="row">
                    <div className="col">
                        Lista de Items
                    </div>
                </div>
                <div className="row">
                    <div className="col align-self-end">
                        Totales
                    </div>
                </div>
            </div>

            <div className="card-footer  bg-transparent">
                <div className="row justify-content-around">
                    <div className="col-4">
                        APROBADO POR
                    </div>
                    <div className="col-4">
                        ATENCION ALMACEN
                    </div>
                </div>
            </div>
        </div>
    )
      
}

export default OC;

