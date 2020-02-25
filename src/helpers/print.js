/******************************************************
 * Las siguientes 3 funciones fueron copiadas desde: https://developer.mozilla.org/en-US/docs/Web/Guide/Printing#Print_an_external_page_without_opening_it
 * 
 * Las modifiqué para que al fallar la impresión desde la misma página arrojara error la función principal,
 * para así poder atajar el error y como plan b abrir la URL en una pestaña nueva.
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

    const htmlForNewWindow =
    "<html>" +
        "<head>" +
            "<style>html, body { padding: 0; margin: 0; } iframe { width: 100%; height: 100%; border: 0;}  </style>" +
        "</head>" +
        '<body>' +
            `<iframe src="${sUrl}"/>` +
        "</body>" +
    "</html>";
    const newWindow = window.open();
    if (newWindow !== null) {
        newWindow.document.write(htmlForNewWindow);
        /**
         * El código de este comentario es como realmente deberia funcionar la impresion.
         * 
         * Al abrirse la pestaña, automaticamente se abre el diálogo de impresion.
         * Cuando el usuario manda a imprimir, automaticamente se cierra la pestaña.
         * 
         * El problema es que este es código es inestable,
         * si el documento se tarda mas de 1 segundo en cargar, el documento se imprimirá vacío,
         * porque se abre el diaĺogo de impresión antes de que haya cargado el documento.
         * 
         * No logré hacer que el padacito de código corriera cuando el `iframe` terminara de cargarse.
         * 
         * El diálogo de impresion en uso actualmente depende del `autoPrint()` de **jsPdf**.
         * 
         * newWindow.onload = function() {
         *     setTimeout(()=>{
         *         newWindow.print()
         *         newWindow.close()
         *     }, 1000)
         * }
         * newWindow.document.close(); // Si no ejecuto esto, no se ejecuta el `onload` --_(:/)_--
         */
    }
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