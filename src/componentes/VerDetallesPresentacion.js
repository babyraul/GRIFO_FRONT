import React, { Component } from "react";
import VerDetallesPresentacionUI from "./VerDetallesPresentacionUI";
import PageError from "../componentes/PageError";
import PageLoading from "../componentes/PageLoading";

class VerDetallesPresentacion extends Component {
  constructor(props) {
    super(props);
    this.state = {
      presentacion: {
        Nombre: "",
        Descripcion: "",
        IdLote: null,
        IdUnidad: null,
        Medida: null,
        IdPresentacion: null
      },
      precios: [],
      lotes: [],
      unidades: [],
      isLoading: false,
      error: null,
      respuestaUpdatePresentacion: null,
      mensajedeactualizacion: null,
      IdPrecio: null,
      precio: {
        IdPrecio: null,
        NombrePrecio: null,
        Precio: null,
        Observaciones: null
      },
      NuevoNombrePrecio: null,
      NuevoPrecio: null,
      NuevasObservaciones: null
    };

    this.handleNombreChange = this.handleNombreChange.bind(this);
    this.handleDescripcionChange = this.handleDescripcionChange.bind(this);
    this.handleTipoCambioChange = this.handleTipoCambioChange.bind(this);
    this.handleUnidadChange = this.handleUnidadChange.bind(this);
    this.handleLoteChange = this.handleLoteChange.bind(this);
    this.handleOnClick = this.handleOnClick.bind(this);
    this.handleNuevoNombrePrecioChange = this.handleNuevoNombrePrecioChange.bind(this);
    this.handleNuevoPrecioChange = this.handleNuevoPrecioChange.bind(this);
    this.handleNuevasObservacionesChange = this.handleNuevasObservacionesChange.bind(this);
    this.handleNombrePrecioChange = this.handleNombrePrecioChange.bind(this);
    this.handlePrecioChange = this.handlePrecioChange.bind(this);
    this.handleObservacionesChange = this.handleObservacionesChange.bind(this);
  }
  componentDidMount() {
    const IdPresentacion = this.props.IdPresentacion;
    this.getPresentacion(IdPresentacion);
    this.getPrecios(IdPresentacion);
    this.getUnidades();
    this.getLotes();
    this.setState({ isLoading: true });
  }

  handleNuevoNombrePrecioChange(e) {    
    this.setState({ NuevoNombrePrecio: e.target.value.toUpperCase()});
  }
  handleNuevoPrecioChange(e) {
    this.setState({ NuevoPrecio: e.target.value.toUpperCase()});
  }
  handleNuevasObservacionesChange(e) {
    this.setState({ NuevasObservaciones: e.target.value.toUpperCase()});
  }
  handleNombrePrecioChange(e) {
    let precio = { ...this.state.precio };
    precio.NombrePrecio = e.target.value.toUpperCase();
    this.setState({ precio: precio });
  }
  handlePrecioChange(e) {
    let precio = { ...this.state.precio };
    precio.Precio = e.target.value;
    this.setState({ precio: precio });
  }
  handleObservacionesChange(e) {
    let precio = { ...this.state.precio };
    precio.Observaciones = e.target.value.toUpperCase();
    this.setState({ precio: precio });
  }

  handleNombreChange(e) {
    let presentacion = { ...this.state.presentacion };
    presentacion.Nombre = e.target.value.toUpperCase();
    this.setState({ presentacion: presentacion });
  }
  handleDescripcionChange(e) {
    let presentacion = { ...this.state.presentacion };
    presentacion.Descripcion = e.target.value.toUpperCase();
    this.setState({ presentacion: presentacion });
  }
  handleLoteChange(e) {
    let presentacion = { ...this.state.presentacion };
    presentacion.IdLote = e.target.value.toUpperCase();
    this.setState({ presentacion: presentacion });
  }
  handleUnidadChange(e) {
    let presentacion = { ...this.state.presentacion };
    presentacion.IdUnidad = e.target.value.toUpperCase();
    this.setState({ presentacion: presentacion });
  }
  handleTipoCambioChange(e) {
    let presentacion = { ...this.state.presentacion };
    presentacion.Medida = e.target.value.toUpperCase();
    this.setState({ presentacion: presentacion });
  }

  getPresentacion(IdPresentacion) {
    fetch(`/api/presentaciones/get/${IdPresentacion}`)
      .then(response => response.json())
      .then(presentacion =>
        this.setState({
          presentacion: presentacion.respuesta[0],
          isLoading: false
        })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }
  handleOnClick(IdPrecio) {
    return () => {
      this.setState({
        IdPrecio: IdPrecio
      });
      this.getPrecio(IdPrecio);
    };
  }

  getPrecio(IdPrecio) {
    fetch(`/api/presentaciones/precios/update/${IdPrecio}`)
      .then(response => response.json())
      .then(precio =>
        this.setState({
          precio: precio.respuesta[0],
          isLoading: false
        })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  getPrecios(IdPresentacion) {
    fetch(`/api/presentaciones/precios/${IdPresentacion}`)
      .then(response => response.json())
      .then(precios =>
        this.setState({
          precios: precios.respuesta,
          isLoading: false
        })
      )
      .catch(error => this.setState({ error, isLoading: false }));
  }

  getLotes() {
    fetch(`/api/productos/lotes/${this.props.IdProducto}`)
      .then(response => response.json())
      .then(lotes =>
        this.setState({ lotes: lotes.respuesta, isLoading: false })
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

  updatePresentacion(IdPresentacion) {
    fetch(`/api/presentaciones/update/${this.props.IdPresentacion}`, {
      method: "POST",
      body: JSON.stringify({
        IdUnidad: this.state.presentacion.IdUnidad,
        Nombre: this.state.presentacion.Nombre,
        Descripcion: this.state.presentacion.Descripcion,
        IdLote: this.state.presentacion.IdLote,
        TipoCambio: this.state.presentacion.Medida
      }),
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json"
      }
    })
      .then(this.setState({ isLoading: false }))
      .then(response => response.json())
      .then(responseData => {
        this.setState({ respuestaUpdatePresentacion: responseData.respuesta });
        if (this.state.respuestaUpdatePresentacion === true) {
          this.setState({
            mensajedeactualizacion: "Se ha actualizado correctamente"
          });
        }
      })
      .catch(error => this.setState({ error, isLoading: false }));
  }

  handleSubmit = async e => {
    e.preventDefault();
    this.setState({
      loading: true,
      error: null
    });
    try {
      await this.updatePresentacion();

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
    const { isLoading, error } = this.state;
    if (isLoading) {
      return <PageLoading />;
    }
    if (error) {
      return <PageError error={this.state.error} />;
    }
    return (
      <VerDetallesPresentacionUI
        presentacion={this.state.presentacion}
        precios={this.state.precios}
        unidades={this.state.unidades}
        lotes={this.state.lotes}
        handleNombre={this.handleNombreChange}
        handleDescripcion={this.handleDescripcionChange}
        handleMedida={this.handleTipoCambioChange}
        handleLote={this.handleLoteChange}
        handleUnidad={this.handleUnidadChange}
        actualizarPresentacion={this.handleSubmit}
        mensajedeactualizacion={this.state.mensajedeactualizacion}
        IdPrecio={this.state.IdPrecio}
        precio={this.state.precio}
        onClick={this.handleOnClick}
        NuevoNombrePrecio={this.state.NuevoNombrePrecio}
        NuevoPrecio={this.state.NuevoPrecio}
        NuevasObservaciones={this.state.NuevasObservaciones}
        handleNuevasObservaciones={this.handleNuevasObservacionesChange}
        handleNuevoPrecio={this.handleNuevoPrecioChange}
        handleNuevoNombrePrecio={this.handleNuevoNombrePrecioChange}
        handleObservacionesPrecio={this.handleObservacionesChange}
        handlePrecio={this.handlePrecioChange}
        handleNombrePrecio={this.handleNombrePrecioChange}
      />
    );
  }
}

export default VerDetallesPresentacion;
