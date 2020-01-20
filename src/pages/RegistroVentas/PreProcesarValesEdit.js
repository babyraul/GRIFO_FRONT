import React from "react";
import "react-moment";
//Header
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";


class PreProcesarValesEdit extends React.Component{

    constructor(){
        super();
        this.state = {
            inputName: "",
        }
    }

    componentDidMount = async () => {
        console.log("holis")
    };


    render () {
        return (
            <React.Fragment>
                <Header
                    parent_icon={parent_icon_header}
                    child_icon={child_icon_header}
                    parent="PreProcesarVales"
                    child="Editar"
                />
                <div className="d-flex justify-content-center">
                  <label>Cargando...</label>
                  <div className="spinner-border text-primary ml-3" role="status">
                    <span className="sr-only">Loading...</span>
                  </div>
                </div>
              </React.Fragment>
        )
    }




}

export default PreProcesarValesEdit