import React from 'react';
import {Link} from 'react-router-dom';
import PageLoading from './PageLoading';
import ClienteForm from "./ClientesForm";
import { async } from 'q';

class Menu extends React.Component{
    constructor(){
        super();
        this.state={
          nombre:"",
        };
    }

    componentDidMount(){
        this.TraerPersonaPorDNI();
    };

    TraerPersonaPorDNI = async () =>{
        try {
            const response = await fetch(`http://aplicaciones007.jne.gob.pe/srop_publico/Consulta/Afiliado/GetNombresCiudadano?DNI=26724415`,{mode: 'no-cors'});
            const persona = await response.text();
            console.log(persona);
            this.setState({
                nombre: persona,
            });

        }catch(error){
          console.log(`Error --- >${error}`);
        }
    };



    render(){

        return(
          <div>nombre: {this.state.nombre}
          {/* <a href="http://aplicaciones007.jne.gob.pe/srop_publico/Consulta/Afiliado/GetNombresCiudadano?DNI=26724415">
            pagina inei
          </a> */}

          </div>
        )
    }
}

export default Menu;