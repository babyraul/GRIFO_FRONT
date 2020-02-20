import React from 'react';
import jsPDF from 'jspdf';  
import html2canvas from 'html2canvas';



const MyTable = ()=>{
    return(
            <div id="pdfdiv">
                <table className="table table-bordered" >
                    <thead>
                        <tr>
                        <th scope="col">#</th>
                        <th scope="col">First</th>
                        <th scope="col">Last</th>
                        <th scope="col">Handle</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                        <th scope="row">1</th>
                        <td>Mark</td>
                        <td>Otto</td>
                        <td>@mdo</td>
                        </tr>
                        <tr>
                        <th scope="row">2</th>
                        <td>Jacob</td>
                        <td>Thornton</td>
                        <td>@fat</td>
                        </tr>
                        <tr>
                        <th scope="row">3</th>
                        <td colspan="2">Larry the Bird</td>
                        <td>@twitter</td>
                        </tr>
                    </tbody>
                </table>
            </div>
    )
}

function printDocument () {  
    debugger
    const input = document.getElementById('pdfdiv');  
    html2canvas(input)  
      .then((canvas) => {  
        var imgWidth = 190;  
        var pageHeight = 290;  
        var imgHeight = canvas.height * imgWidth / canvas.width;  
        var heightLeft = imgHeight;  
        const imgData = canvas.toDataURL('image/png');  
        const pdf = new jsPDF('p', 'mm', 'a4')  
        var position = 10;  
        var heightLeft = imgHeight;  
        pdf.addImage(imgData, 'JPEG',10, position, imgWidth, imgHeight);  
        pdf.save("download.pdf");  
      });  
}

function RptListaOC (props) {
    
    return(
        <div className="container m-5">
            <MyTable/>
            <button onClick={printDocument} variant="contained" color="primary"> Generate Pdf </button>  
               
        </div>
    )
}


export default RptListaOC;