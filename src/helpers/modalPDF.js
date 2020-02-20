import React, { useEffect } from 'react'
import ReactDOM from 'react-dom'
import jsPDF from 'jspdf';  
import html2canvas from 'html2canvas';


function printDocument (nomFile) {  
    // NombreFile="Luis.pdf"
    const input = document.getElementById('pdfdiv');  
    // const input = ()<OC/>
    return html2canvas(input,{
        width: 1200,
        height: 1200,
        onrendered: function(canvas){
            var ctx = canvas.getContext('3d');
            ctx.webkitImageSmoothingEnabled = false; 
            ctx.mozImageSmoothingEnabled = false; 
            ctx.imageSmoothingEnabled = false; 
            var myImage = canvas.toDataURL("image/jpeg,1.0");
        }
    }).then((canvas) => {  
        var imgWidth = 190;//190;  
        var pageHeight = 290; //290;  
        var imgHeight = canvas.height * imgWidth / canvas.width;  
        var heightLeft = imgHeight;  
        const imgData = canvas.toDataURL('image/png');  
        const pdf = new jsPDF('p', 'mm', 'a4')  
        var position = 10;//10;  
        var heightLeft = imgHeight;  
        pdf.addImage(imgData, 'JPEG',10, position, imgWidth, imgHeight);  
        pdf.save(nomFile);  
      });        
}


function ModalPDF (props) {
    
    useEffect( () => { printDocument(props.nombreFile) },  [] );
    useEffect( props.onClose );
    
    const comp = (
                <div className="container" id="pdfdiv">
                    {props.children}
                </div>
    );

    return ReactDOM.createPortal(comp, document.getElementById('modal'));
}

export default ModalPDF