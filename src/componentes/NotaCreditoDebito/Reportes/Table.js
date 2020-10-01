import React from 'react';

import {
    Page,
    Text,
    View,
    Document,
    StyleSheet,
    Image,
    PDFDownloadLink,
    PDFViewer
} from "@react-pdf/renderer";


const styleTable = StyleSheet.create({
    table: { 
        display: "table", 
        width: "auto", 
        borderStyle: "solid", 
        borderColor: '#bfbfbf',
        borderWidth: 1, 
        borderRightWidth: 0, 
        borderBottomWidth: 0,
        paddingTop: 15,
        paddingBottom: 15,
        paddingHorizontal: 15,
      },
})

const myTable = (data) =>{
    <Document>
        <Page>
            <View style={styleTable.table}>
            </View>
         </Page>
    </Document>
}

function Table(props){
    myTable(props);
    return(
    <myTable>{props.children}</myTable>
    )

}

export default Table;

