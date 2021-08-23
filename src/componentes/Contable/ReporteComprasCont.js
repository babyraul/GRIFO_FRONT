import React from "react";
import ReactHTMLTableToExcel from 'react-html-to-excel';
import * as FileSaver from 'file-saver';

import * as XLSX from 'xlsx'

export default class ReporteComprasCont extends React.Component {

    constructor(props) {
        super(props);

    }

    lmao() {
        const table = document.getElementById('table-to-xls')
        let file = XLSX.utils.table_to_book(table, {sheet: "hoja 1"})
        console.log(file)
        XLSX.write(file, {bookType: 'xlsx', bookSST: true, type: 'base64'})
        XLSX.writeFile(file, 'file.xlsx')
    }

    render() {
        return (
            <div>
                <button onClick={this.lmao}>lmao</button>
                {/*<ReactHTMLTableToExcel*/}
                {/*    id="test-table-xls-button"*/}
                {/*    className="download-table-xls-button"*/}
                {/*    table="table-to-xls"*/}
                {/*    filename="tablexls"*/}
                {/*    sheet="tablexls"*/}
                {/*    buttonText="Download as XLS"/>*/}


                <table id="table-to-xls" hidden={true}>
                    <tr>
                        <td width="500px">FORMATO 14.1: REGISTRO DE VENTA E INGRESOS</td>
                    </tr>
                    <tr></tr>
                    <tr>
                        <td>PERIODO:</td>
                        <td>periodo xd</td>
                    </tr>
                    <tr>
                        <td>RUC:</td>
                        <td>ruc xd</td>
                    </tr>
                    <tr>
                        <td>APELLIDOS Y NOMBRES, DENOMINACIÓN O RAZÓN SOCIAL:</td>
                        <td>lmao</td>
                    </tr>
                    <tr></tr>
                    <tr>
                        <td rowSpan={3}>
                            NÚMERO CORRELATIVO DEL REGISTRO O CÓDIGO ÚNICO DE LA OPERACIÓN
                        </td>
                    </tr>
                </table>
            </div>
        )
    }

}
