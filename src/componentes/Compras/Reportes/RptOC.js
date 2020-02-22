import React from 'react'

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

const styles = StyleSheet.create({
    body: {
      padding: 10
    },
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
    tableRow: { 
      margin: "auto", 
      flexDirection: "row" 
    }, 
    tableColHeader: { 
      width: "25%", 
      borderStyle: "solid", 
      borderColor: '#bfbfbf',
      borderBottomColor: '#000',
      borderWidth: 1, 
      borderLeftWidth: 0, 
      borderTopWidth: 0
    },   
    tableCol: { 
      width: "25%", 
      borderStyle: "solid", 
      borderColor: '#bfbfbf',
      borderWidth: 1, 
      borderLeftWidth: 0, 
      borderTopWidth: 0 
    }, 
    tableCellHeader: {
      margin: "auto", 
      margin: 5, 
      fontSize: 12,
      fontWeight: 500
    },  
    tableCell: { 
      margin: "auto", 
      margin: 5, 
      fontSize: 10 
    },
    
    title: {
      fontSize: 24,
      textAlign: 'center',
      paddingTop: 20,
      paddingBottom: 15,
      paddingHorizontal: 90
    },
    
    header: { 
      display: "table", 
      width: "100%", 
      borderStyle: "solid", 
      borderColor: '#bfbfbf',
      borderWidth: 1, 
      borderRightWidth: 0, 
      borderBottomWidth: 0,
      paddingTop: 15,
      paddingBottom: 15,
      paddingHorizontal: 15,
    },
    seccion_row: {
      width: "10%", 
      borderWidth: 1, 
      fontSize: 12
    },  
    tableRowHeader: {
      width: "10%", 
      borderWidth: 1, 
      fontSize: 12
    },  
    tableRowCell: {
      width: "80%", 
      borderWidth: 1, 
      fontSize: 12
    },  
    tableRowProv: { 
      width: "auto", 
      margin: "0", 
      flexDirection: "row" 
    }, 
  });
  
const MyDoc = (data) => (
    <Document>
      <Page style={styles.body}>
        <View>
          <Text style={styles.title}>Reporte OC N°-2020-001</Text>
        </View>
        <View style={styles.header}>
            <View style={styles.tableRowProv}> 
              <Text style={styles.tableRowHeader}>Proveedor:</Text> 
              <Text style={styles.tableRowCell}>SERVICIOS ALIMENTICIOS CORPORATIVOS SAC</Text> 
            </View>
        </View>
        
        <View style={styles.table}> 
          <View style={styles.tableRow}> 
            <View style={styles.tableColHeader}> 
              <Text style={styles.tableCellHeader}>Product</Text> 
            </View> 
            <View style={styles.tableColHeader}> 
              <Text style={styles.tableCellHeader}>Type</Text> 
            </View> 
            <View style={styles.tableColHeader}> 
              <Text style={styles.tableCellHeader}>Period</Text> 
            </View> 
            <View style={styles.tableColHeader}> 
              <Text style={styles.tableCellHeader}>Price</Text> 
            </View> 
          </View>
          <View style={styles.tableRow}> 
            <View style={styles.tableCol}> 
              <Text style={styles.tableCell}>React-PDF</Text> 
            </View> 
            <View style={styles.tableCol}> 
              <Text style={styles.tableCell}>3</Text> 
            </View> 
            <View style={styles.tableCol}>
              <Text style={styles.tableCell}>2019-02-20 - 2020-02-19</Text> 
            </View>
            <View style={styles.tableCol}> 
              <Text style={styles.tableCell}>5€</Text> 
            </View> 
          </View> 
          <View style={styles.tableRow}> 
            <View style={styles.tableCol}> 
              <Text style={styles.tableCell}>Another row</Text> 
            </View> 
            <View style={styles.tableCol}> 
              <Text style={styles.tableCell}>Capítulo I: Que trata de la condición y ejercicio del famoso hidalgo D.
          Quijote de la Mancha</Text> 
            </View> 
            <View style={styles.tableCol}>
              <Text style={styles.tableCell}>2019-05-20 - 2020-07-19</Text> 
            </View>
            <View style={styles.tableCol}> 
              <Text style={styles.tableCell}>25€</Text> 
            </View> 
          </View>        
        </View>
      </Page>
    </Document>
  );

  const Estilos = StyleSheet.create({
    page:{
        fontSize: 11,
        paddingTop:30,
        paddingBottom:30,
        paddingLeft:30,
        paddingRight:30,
    },
    header: {
        display: "flex",
        justifyContent: "space-between",
        padding: 5,
        flexDirection: "row",
        borderColor: "#bfbfbf",
        borderWidth: 1,
        
    },
    emp_logo: {
        display:"flex",
        alignContent:"center",
        alignItems:"center",
        width:"20%",
        borderColor: "#bfbfbf",
        borderWidth: 1,
    },
    emp_info:{
        display:"flex",
        width:"80%",
        padding: 10,
        flexDirection: "col",
        borderColor: "#bfbfbf",
        borderWidth: 1,
        textAlign:"center",
    },
    emp_info_title:{
        fontSize: "14",
        fontWeight:"800",
        borderWidth: 0,
    },
    body: {
        display: "flex",
        justifyContent: "col",
        padding: 5,
        flexDirection: "row",
        borderColor: "#bfbfbf",
        borderWidth: 1,
        marginTop: 5,
    },
    body_prov: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        borderColor: "#bfbfbf",
        // width:"100%"
    },
    body_prov_info: {
        display:"flex",
        flexDirection: "row",
        justifyContent: "space-between",
        padding: 3,
        width:"80%",
        borderWidth: 1,
        borderColor: "#bfbfbf",
    },
    body_prov_info_c1: {
        display:"flex",
        flexDirection: "column",
        width:"60%",
    },
    body_prov_info_c2: {
        display:"flex",
        flexDirection: "column",
        width:"39%",
    },
    body_prov_oc: {
        padding: 3,
        width:"20%",
        borderWidth: 1,
        borderColor: "#bfbfbf",
    },
    cell_etiqueta:{
        fontSize: 9,
        marginBottom:2,
        fontWeight:"900",
        color: "#bfbfbf",
    },
    cell:{
        marginBottom:2
    }

});
const OtroDoc=()=>(
      <Document>
          <Page style={Estilos.page}>
              <View style={Estilos.header}>
                  <View style={Estilos.emp_logo}>
                       <Image src="150.jpg" /> 
                  </View>
                  <View style={Estilos.emp_info}>
                        <Text style={Estilos.emp_info_title}>Orden de Compra N°</Text>
                        <Text>Información de la Empresa Cliente</Text>
                  </View>
              </View>
              <View style={Estilos.body}>
                    <View style={Estilos.body_prov}>
                        <View style={Estilos.body_prov_info}>
                            <View style={Estilos.body_prov_info_c1}>
                                <Text style={Estilos.cell_etiqueta}>Proveedor:</Text>
                                <Text  style={Estilos.cell}>SERVICIOS ALIMENTICIOS CORPORATIVOS SAC</Text>                                
                                <Text style={Estilos.cell_etiqueta}>Dirección:</Text>
                                <Text  style={Estilos.cell}>Calle San Cirilo 356</Text>                                
                                <Text style={Estilos.cell_etiqueta}>Teléfono:</Text>
                                <Text  style={Estilos.cell}>076-986533</Text>                                
                            </View>
                            <View style={Estilos.body_prov_info_c2}>
                                <Text style={Estilos.cell_etiqueta}>RUC:</Text>
                                <Text style={Estilos.cell}>20514178951</Text>                                
                            </View>
                        </View>
                        <View style={Estilos.body_prov_oc}>
                            <Text  style={Estilos.cell}>Info OC</Text>
                        </View>
                    </View>
              </View>
          </Page>

      </Document>
      )
  

  const RptOC= (props) =>{
    
    MyDoc(props.data);

    return(
        <OtroDoc/>
    )
  }

  export default RptOC