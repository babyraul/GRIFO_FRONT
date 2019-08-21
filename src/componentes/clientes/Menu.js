import React from 'react';
import {Link} from 'react-router-dom';
import PageLoading from './PageLoading';
import ClienteForm from "./ClientesForm";
import { async } from 'q';

class Menu extends React.Component{
    constructor(){
        super();
        this.state={
          contribuyente:{},
          nombre:"",
        };
    }

    componentDidMount(){
      console.log("ingresa");
        this.TraerPersonaPorDNI('20514178951');
    };

    TraerPersonaPorDNI = async (ruc) =>{
        // try {
            const prefijo=`https://cors-anywhere.herokuapp.com/`
            const response = await fetch(`${prefijo}https://api.sunat.cloud/ruc/${ruc}`,{mode: 'cors'});
            const persona = await response.json();
            this.setState({
                contribuyente: persona, 
            });

        // }catch(error){
          // console.log(`Error --- >${error}`);
        // }
    };



    render(){

        return(
          <div>
            <p>RUC: {this.state.contribuyente.ruc}</p>
            <p>RAZON SOCIAL: {this.state.contribuyente.razon_social}</p>
            <p>NOMBRE COMERCIAL: {this.state.contribuyente.nombre_comercial}</p>
            <p>CONDICION: {this.state.contribuyente.contribuyente_condicion}</p>
            <p>ESTADO: {this.state.contribuyente.contribuyente_estado}</p>
          </div>
        )
    }
}

export default Menu;