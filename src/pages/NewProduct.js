import React, { Component } from "react";
import Header from "../componentes/Header";
import parent_icon_header from "../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../componentes/images/icons8-add-property-501white.png";
import NewProductUI from "./NewProductUI";

class NewProduct extends Component {
  render() {
    return (
      <div>
        <Header
          parent_icon={parent_icon_header}
          child_icon={child_icon_header}
          parent="Productos"
          child="Nuevo"
        />
        <div className="container">
          <NewProductUI />
        </div>
      </div>
    );
  }
}

export default NewProduct;
