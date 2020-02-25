/******************************************************
 * Las siguientes 3 funciones fueron copiadas de: https://developer.mozilla.org/en-US/docs/Web/Guide/Printing#Print_an_external_page_without_opening_it
 * Las modifiqué para que al fallar la impresión arrojara error la función principal,
 * para así poder atajar el error y como plan b abrir pestaña para imprimir.
 ******************************************************/

const closePrintGenerator = iframe => function () {
    document.body.removeChild(iframe);
}

const setPrintGenerator = (resolve, reject) => function () {
    const closePrint = closePrintGenerator(this);
    try {
        this.contentWindow.onbeforeunload = closePrint;
        this.contentWindow.onafterprint = closePrint;
        this.contentWindow.focus(); // Required for IE
        this.contentWindow.print();
        resolve();
    } catch (error) {
        return reject(error)
    }
}

const printPage = sURL => new Promise((resolve, reject) => {
    var oHiddFrame = document.createElement("iframe");
    oHiddFrame.onload = setPrintGenerator(resolve, reject);
    oHiddFrame.style.position = "fixed";
    oHiddFrame.style.right = "0";
    oHiddFrame.style.bottom = "0";
    oHiddFrame.style.width = "0";
    oHiddFrame.style.height = "0";
    oHiddFrame.style.border = "0";
    oHiddFrame.src = sURL;
    document.body.appendChild(oHiddFrame);
})

const printNewTab = sUrl => {
    // const htmlForNewWindow =
    // "<html>" +
    //     "<head>" +
    //         "<script>" +
    //             "function onMyFrameLoad() {" +
    //                 "console.log('asdadasd');" +
    //                 "window.print();" +
    //                 "window.close();" +
    //                 "console.log('cxzczxc');" +
    //             "};" +
    //         "</script>" +
    //         "<style>html, body { padding: 0; margin: 0; } iframe { width: 100%; height: 100%; border: 0;}  </style>" +
    //     "</head>" +
    //     '<body >' +
    //         `<iframe id="printframe" onload="onMyFrameLoad()"/>` +
    //     "</body>" +
    // "</html>";

    const htmlForNewWindow =
    "<html>" +
        "<head>" +
            "<style>html, body { padding: 0; margin: 0; } iframe { width: 100%; height: 100%; border: 0;}  </style>" +
        "</head>" +
        '<body>' +
            `<iframe src="${sUrl}"/>` +
        "</body>" +
    "</html>";
    // onload="self.print();self.close()"
    const newWindow = window.open();
    if (newWindow !== null) {
        newWindow.document.write(htmlForNewWindow);
        // newWindow.onload = function() {
        //     // console.log("windows loaded")
        //     const iframe = newWindow.document.getElementById("printframe");
        //     // iframe.onload = function () {
        //     //     console.log("iframe loaded")
        //     //     newWindow.print()
        //     //     newWindow.close()
        //     // }
        //     iframe.src = sUrl;
        //     // const iframe = document.createElement("iframe");
        //     // iframe.onload = function () {
        //     //     console.log("iframe loaded")
        //     //     newWindow.print()
        //     //     newWindow.close()
        //     // }
        //     // iframe.src = sUrl;
        //     // document.body.appendChild(iframe);
        // }
        // newWindow.document.close();
    }
    // const newWindow = window.open(sUrl, 'print');
    // newWindow.onload = () => {
    //     newWindow.onafterprint = () => {
    //         console.log('ya imprimió')
    //         newWindow.close()
    //     }
    //     newWindow.print();
    // }
}

const print = async (sUrl, sUrlNewWindow = sUrl) => {
    // Intentar imprimir desde la misma página
    await printPage(sUrl)
      .catch ( error => {
        console.warn(error)
        console.log("No se pudo imprimir desde la misma página, se intentará imprimir en una pestaña nueva")
        // Imprimir abriendo una pestaña
        printNewTab(sUrlNewWindow);
      })
}

export default print;