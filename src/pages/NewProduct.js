import React, { Component } from "react";
import Header from "../componentes/Header";
import parent_icon_header from "../componentes/images/icons8-barcode-52.png";
import child_icon_header from "../componentes/images/icons8-add-property-501white.png";
import NewProductUI from "./NewProductUI";
import PageError from "../componentes/PageError";
import PageLoading from "../componentes/PageLoading";

class NewProduct extends Component {
  constructor(props) {
    super(props);
    this.state = {
      unidades: [],
      tipoexistencia: [],
      afectacion: [],
      segmentos: [],
      idsegmento: null,
      clases: [],
      idclase: null,
      commodities: [],
      idcommodity: null,
      osces: [],
      idosce: null,
      idunidad: null,
      idtipoexistencia: null,
      idafectacion:null,
      nombreproducto: "",
      descripcionproducto:"",
      isLoading: false,
      error: null
    };
    this.handleSegmentoChange = this.handleSegmentoChange.bind(this);
    this.handleClaseChange = this.handleClaseChange.bind(this);
    this.handleCommodityChange = this.handleCommodityChange.bind(this);
    this.handleOsceChange = this.handleOsceChange.bind(this);
    this.handleUnidadChange = this.handleUnidadChange.bind(this);
    this.handleTipoExistenciaChange = this.handleTipoExistenciaChange.bind(this);
    this.handleAfectacionChange = this.handleAfectacionChange.bind(this);
    this.handleNombreChange = this.handleNombreChange.bind(this);
    this.handleDescripcionChange = this.handleDescripcionChange.bind(this);
  }

  componentDidMount() {
    this.getSegmentos();
    this.getUnidades();
    this.getTipoExistencia();
    this.getTipoAfectacion();
    this.setState({ isLoading: true });
  }

  handleSegmentoChange(e) {
    this.setState({ idsegmento: e.value });
    this.getClases();
    this.setState({ idclase: null, idosce: null, idcommodity: null });
  }

  handleClaseChange(e) {
    this.setState({ idclase: e.value });
    this.getCommodities();
    this.setState({ idosce: null, idcommodity: null });
  }

  handleCommodityChange(e) {
    this.setState({ idcommodity: e.value });
    this.getOsces();
    this.setState({ idosce: null });
  }
  handleOsceChange(e) {
    this.setState({ idosce: e.value });
  }


  handleUnidadChange(e) {
    this.setState({ idunidad: e.value });
  }
  handleTipoExistenciaChange(e) {
    this.setState({ idtipoexistencia: e.value });
  }
  handleAfectacionChange(e) {
    this.setState({ idafectacion: e.value });
  }

  handleNombreChange(e) {
    this.setState({ nombreproducto: e.target.value.toUpperCase() });
    console.log(this.state.nombreproducto)
  }
  handleDescripcionChange(e) {
    this.setState({ descripcionproducto: e.target.value.toUpperCase() });
    console.log(this.state.descripcionproducto)
  }

  getSegmentos() {
    fetch("/api/productos/segmentos")
      .then(response => response.json())
      .then(segmentos =>
        this.setState({ segmentos: segmentos.respuesta, isLoading: false })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  getUnidades() {
    fetch("/api/productos/unidades")
      .then(response => response.json())
      .then(unidades =>
        this.setState({ unidades: unidades.respuesta, isLoading: false })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  getTipoExistencia() {
    fetch("/api/productos/tipoexistencias")
      .then(response => response.json())
      .then(tipoexistencia =>
        this.setState({
          tipoexistencia: tipoexistencia.respuesta,
          isLoading: false
        })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  getTipoAfectacion() {
    fetch("/api/productos/afectacion")
      .then(response => response.json())
      .then(afectacion =>
        this.setState({ afectacion: afectacion.respuesta, isLoading: false })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  getClases() {
    fetch(`/api/productos/clases/${this.state.idsegmento}`)
      .then(response => response.json())
      .then(clases =>
        this.setState({ clases: clases.respuesta, isLoading: false })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }
  getCommodities() {
    fetch(`/api/productos/commodities/${this.state.idclase}`)
      .then(response => response.json())
      .then(commodities =>
        this.setState({ commodities: commodities.respuesta, isLoading: false })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }
  getOsces() {
    fetch(`/api/productos/productososce/${this.state.idcommodity}`)
      .then(response => response.json())
      .then(osces =>
        this.setState({ osces: osces.respuesta, isLoading: false })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  render() {
    const { isLoading, error } = this.setState;
    if (isLoading) {
      return <PageLoading />;
    }
    if (error) {
      return <PageError error={this.statement.error} />;
    }
    return (
      <div>
        <Header
          parent_icon={parent_icon_header}
          child_icon={child_icon_header}
          parent="Productos"
          child="Nuevo"
        />
        <div className="container">
          <NewProductUI
            segmentos={this.state.segmentos}
            unidades={this.state.unidades}
            tipoexistencia={this.state.tipoexistencia}
            tipoafectacion={this.state.afectacion}
            seleccionarsegmento={this.handleSegmentoChange}
            clases={this.state.clases}
            idsegmento={this.state.idsegmento}
            idclase={this.state.idclase}
            seleccionarclase={this.handleClaseChange}
            commodities={this.state.commodities}
            idcommodity={this.state.idcommodity}
            seleccionarcommodity={this.handleCommodityChange}
            osces={this.state.osces}
            idosce={this.state.idosce}
            seleccionarosce={this.handleOsceChange}
            idunidad={this.state.idunidad}
            idtipoexistencia={this.state.idtipoexistencia}
            idafectacion={this.state.idafectacion}
            seleccionarunidad={this.handleUnidadChange}
            seleccionartipoexistencia={this.handleTipoExistenciaChange}
            seleccionarafectacion={this.handleAfectacionChange}
            nombreproducto={this.state.nombreproducto}
            escribirnombre={this.handleNombreChange}
            descripcionproducto={this.state.descripcionproducto}
            escribirdescripcion={this.handleDescripcionChange}
          />
        </div>
      </div>
    );
  }
}

export default NewProduct;
