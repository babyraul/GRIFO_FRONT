import React from "react";
import CompraExternaForm from "./old.CompraExternaForm"
import swal from "sweetalert";
import PageLoading from '../PageLoading';
import {
    calcularTotalesDetMovAlmacen,
    decimalAdjust,
    EXONERADA,
    ID_TIPO_TRANSACCION,
    INAFECTA
} from "../../Global";
import {isNumber} from "../../helpers/utils";
import {notificarError, notificarMsg} from "../Almacenes/AlmacenNotify";
import moment from "moment";
import _ from "lodash";

export default function CompraExternaEditar() {
    return <div>
        <h1>Editar</h1>
    </div>
}