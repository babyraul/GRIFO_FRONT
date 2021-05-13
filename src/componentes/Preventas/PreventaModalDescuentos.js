import React from 'react';

class PreventaModalDescuentos extends React.Component{
    render(){
        return(
            <React.Fragment>
                <div className="row form-group col-12">
                    {this.props.ItemDescuento.descripcion}
                </div>
                {this.props.ItemDescuento.NombrePresentacion === "PRINCIPAL"? null :
                <div className="row form-group col-12">

                </div>
                }
                <div className="row form-group col-12">

                    <label className="mr-1">Descuento</label>
                    <input
                        type="number"
                        readOnly={this.props.load}
                        disabled={this.props.load}
                        step="1"
                        min="0"
                        max="999999.999999"
                        value={this.props.ItemDescuento.Descuento}
                        onChange={e => this.props.DescuentoChange(e, this.props.ItemDescuento)}
                        onClick={e => e.target.select()}
                        onBlur={e => this.props.onBlurDescuento(e, this.props.ItemDescuento)}
                    />
                </div>
                <div className="row form-group col-12">
                <label className="mr-2 mt-1" htmlFor="customCheckDescuento">Gratuito</label>
                    <input
                        id="customCheckDescuento"
                        disabled={this.props.load}
                        type="checkbox"
                        name="gratis"
                        className="gratis mt-2 mr-2"
                        onChange={e => this.props.onChangeCheckBoxGratuito(e, this.props.ItemDescuento)}
                        value={this.props.ItemDescuento.Gratuito}
                        checked={this.props.ItemDescuento.checked}
                    />
                </div>
            </React.Fragment>
        )
    }
}

export default PreventaModalDescuentos
