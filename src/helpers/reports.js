import moment from "moment";

export function getConfExcelForDocReport(data) {
    return [
        {
            columns: [
                {
                    title: "FECHA",
                    width: {wpx: 90}
                },
                {
                    title: "TIPO",
                },
                {
                    title: "SERIE",
                    width: {wpx: 200}
                },
                {
                    title: "Nro. Comp",
                    width: {wpx: 100}
                },
                {
                    title: "NUMERO DE DOCUMENTO",
                    width: {wpx: 100}
                },
                {
                    title: "EXONERADAS",
                    width: {wpx: 100}
                },
                {
                    title: "INAFECTAS"
                },
                {
                    title: "GRAVADAS"
                },
                {
                    title: "IGV"
                },
                {
                    title: "TOTAL"
                }
            ],

            data: data.map(row => {
                return [
                    {
                        value: moment(row.fechaEmision).format('DD-MM-YYYY'),
                    },
                    {
                        value: row.codigo,
                    },
                    {
                        value: row.serie || "",
                    },
                    {
                        value: row.numero || "",
                    },
                    {
                        value: row.numDocCliente,
                    },
                    {
                        value: row.exoneradas,
                    },
                    {
                        value: row.inafectas,
                    },
                    {
                        value: row.gravadas,
                    },
                    {
                        value: row.igv,
                    },
                    {
                        value: row.total,
                    }
                ];
            })
        }
    ];
}
