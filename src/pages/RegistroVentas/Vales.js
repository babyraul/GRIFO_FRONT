import React, { Component } from "react";
import ValesUI from "./ValesUI";
import Header from "../../componentes/Header";
import parent_icon_header from "../../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../../componentes/images/icons8-clipboard-52.png";

class Vales extends Component {
  constructor(props) {
    super(props);
    this.state = {
      vales: [],
      IdVale: null
    };

    this.getVales = this.getVales.bind(this);
    this.handleVerVale = this.handleVerVale.bind(this);
  }
  
  componentDidMount() {
    this.getVales(this.state.FechaVales);
  }

  formatDate(date) {
    var d = new Date(date),
      month = "" + (d.getMonth() + 1),
      day = "" + d.getDate(),
      year = d.getFullYear();

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    return [year, month, day].join("-");
  }

  getVales() {

    fetch(`/api/vales/pendientes`)
      .then(response => response.json())
      .then(vales =>
        this.setState({
          vales: vales.respuesta,
          isLoading: false
        })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  handleVerVale(IdVale) {
    return () => {
       this.props.history.push(`/vales/get/${IdVale}`)
      }
  }
  render() {
    return (
      <>
        <Header
          parent_icon={parent_icon_header}
          child_icon={child_icon_header}
          parent="Vales"
          child="Gestión"
        />
        <ValesUI 
        {...this.state}        
        formatDate = {this.formatDate} 
        handleVerVale={this.handleVerVale}
        />
      </>
    );
  }
}

export default Vales;
