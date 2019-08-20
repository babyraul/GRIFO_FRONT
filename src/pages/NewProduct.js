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
      familias: [],
      idfamilia: null,
      clases: [],
      idclase: null,
      commodities: [],
      idcommodity: null,
      osces: [],
      idosce: null,
      idunidad: null,
      idtipoexistencia: null,
      idafectacion: null,
      nombreproducto: "",
      descripcionproducto: "",
      codigobarra: "",
      isLoading: false,
      error: null,
      idempresa: 1,
      newproduct: [],
      respuesta:[]
    };

    this.handleSegmentoChange = this.handleSegmentoChange.bind(this);
    this.handleFamiliaChange = this.handleFamiliaChange.bind(this);
    this.handleClaseChange = this.handleClaseChange.bind(this);
    this.handleCommodityChange = this.handleCommodityChange.bind(this);
    this.handleOsceChange = this.handleOsceChange.bind(this);
    this.handleUnidadChange = this.handleUnidadChange.bind(this);
    this.handleTipoExistenciaChange = this.handleTipoExistenciaChange.bind(this);
    this.handleAfectacionChange = this.handleAfectacionChange.bind(this);
    this.handleNombreChange = this.handleNombreChange.bind(this);
    this.handleDescripcionChange = this.handleDescripcionChange.bind(this);
    this.handleCodigoBarrasChange = this.handleCodigoBarrasChange.bind(this);
  }

  componentDidMount() {
    this.getSegmentos();
    this.getUnidades();
    this.getTipoExistencia();
    this.getTipoAfectacion();
    this.setState({ isLoading: true });
  }
  handleFamiliaChange(e) {
    this.setState({ idfamilia: e.value });
    this.getClases();
    this.setState({ idclase: null, idosce: null, idcommodity: null });
  }

  handleSegmentoChange(e) {
    this.setState({ idsegmento: e.value });
    this.getFamilias();
    this.setState({ idfamilia: null, idclase: null, idosce: null, idcommodity: null });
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
  }
  handleDescripcionChange(e) {
    this.setState({ descripcionproducto: e.target.value.toUpperCase() });
  }
  handleCodigoBarrasChange(e) {
    this.setState({ codigobarra: e.target.value.toUpperCase() });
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

  getFamilias() {
    fetch(`/api/productos/familias/${this.state.idsegmento}`)
      .then(response => response.json())
      .then(familias =>
        this.setState({ familias: familias.respuesta, isLoading: false })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }
  getClases() {
    fetch(`/api/productos/clases/${this.state.idfamilia}`)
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

  //New Product

  addNewProduct() {
    fetch("/api/productos/new", {
      method: "POST",
      body: JSON.stringify({
        IdEmpresa: this.state.idempresa,
        IdCommodity: this.state.idcommodity,
        IdProductoOsce: this.state.idosce,
        CodigoBarra: this.state.codigobarra,
        IdUnidad: this.state.idunidad,
        Nombre: this.state.nombreproducto,
        Descripcion: this.state.descripcionproducto,
        IdAfectacionIgv: this.state.idafectacion,
        IdTipoExistencia: this.state.idtipoexistencia
      }),
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      }
    })
    .then(this.setState({ isLoading: false }))
    .then(response => response.json())
    .then((responseData) => {
      console.log(responseData);
      this.setState({respuesta : responseData.respuesta[0].IdProducto})

      this.props.history.push(`/presentaciones/${this.state.respuesta}`)
    })
    .catch(error => this.setState({ error, isLoading: false }));
  }
  
  getIdProducto(data) {
    return data.map(respuesta1 => {
      return ([
        respuesta1.IdProducto
       ] );
    });
  }
  handleSubmit = async e => {
    e.preventDefault();
    this.setState({
      loading: true,
      error: null
    });
    try {
      await this.addNewProduct();
      this.setState({
        loading: false
      });
    } catch (error) {
      this.setState({
        loading: false,
        error: error
      });
    }
  };

  render() {
    if (this.state.isloading) {
      return <PageLoading />;
    }
    if (this.state.error) {
      return <PageError />;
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
            IdSegmento={this.state.idsegmento}
            seleccionarfamilia={this.handleFamiliaChange}
            familias={this.state.familias}
            IdFamilia={this.state.idfamilia}
            IdClase={this.state.idclase}
            seleccionarclase={this.handleClaseChange}
            commodities={this.state.commodities}
            IdCommodity={this.state.idcommodity}
            seleccionarcommodity={this.handleCommodityChange}
            osces={this.state.osces}
            IdProductoOsce={this.state.idosce}
            seleccionarosce={this.handleOsceChange}
            IdUnidad={this.state.idunidad}
            IdTipoExistencia={this.state.idtipoexistencia}
            IdAfectacionIgv={this.state.idafectacion}
            seleccionarunidad={this.handleUnidadChange}
            seleccionartipoexistencia={this.handleTipoExistenciaChange}
            seleccionarafectacion={this.handleAfectacionChange}
            Nombre={this.state.nombreproducto}
            escribirnombre={this.handleNombreChange}
            Descripcion={this.state.descripcionproducto}
            escribirdescripcion={this.handleDescripcionChange}
            envionewproducto={this.handleSubmit}
            CodigoBarra={this.state.codigobarra}
            escribircodigobarras={this.handleCodigoBarrasChange}
            IdEmpresa={this.state.idempresa}
          />
        </div>
      </div>
    );
  }
}

export default NewProduct;
