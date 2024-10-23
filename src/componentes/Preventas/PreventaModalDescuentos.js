import React from 'react';
import { decimalAdjust } from '../../Global';

class PreventaModalDescuentos extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            descuento: props.ItemDescuento.Descuento > 0 ? props.ItemDescuento.Descuento / props.ItemDescuento.Cantidad : 0
        }

        this.notifyDescuentoChange = this.notifyDescuentoChange.bind(this);
    }

    componentDidMount() {
        this.fetchDescuentoPredefinido();
    }

    componentWillUnmount() {
        this.props.onBlurDescuento(null, this.props.ItemDescuento)
    }

    async fetchDescuentoPredefinido() {
        const idPresentacion = this.props.ItemDescuento.IdPresentacion;

        const req = await fetch(`/api/presentaciones/${idPresentacion}/descuento-predefinido`);

        if (!req.ok) {
            return;
        }

        const data = await req.json();

        this.props.DescuentoChange({
            target: { value: data.Descuento }
        }, this.props.ItemDescuento);
    }

    notifyDescuentoChange(e) {
        this.setState({ descuento: e.target.value })

        this.props.DescuentoChange({
            target: {
                value: e.target.value * this.props.ItemDescuento.Cantidad
            }
        }, this.props.ItemDescuento)
    }
    

    render() {
        const item = this.props.ItemDescuento;
        const afectsIgv = this.props.afectsIgv;

        return (
            <div className="m-3">
                <div className="row form-group col-12">
                    {this.props.ItemDescuento.descripcion}
                </div>
                <div className="row">
                    <div className="col-12 col-md-5 form-group">
                        <label>{`Dscto X ${item.unidadMedida}`}</label>
                        <input
                            type="number"
                            readOnly={this.props.load}
                            disabled={this.props.load}
                            step="1"
                            min="0"
                            onClick={e => e.target.select()}
                            className='form-control'
                            value={this.props.ItemDescuento.Descuento}
                            onChange={this.notifyDescuentoChange}
                            onBlur={e => this.props.onBlurDescuento(e, this.props.ItemDescuento)}
                        />
                    </div>

                    <div className="col-12 col-md-3 form-group">
                        <label>Cantidad </label>
                        <input
                            type="number"
                            className='form-control'
                            readOnly={true}
                            disabled={true}
                            value={item.Cantidad}
                        />
                    </div>

                    <div className="col-12 col-md-4 form-group">
                        <label>Total dscto.</label>
                        <input
                            type="number"
                            className='form-control'
                            readOnly={true}
                            disabled={true}
                            value={this.props.ItemDescuento.Cantidad * this.props.ItemDescuento.Descuento}
                        />
                    </div>
                </div>
                <div className="row">
                    <div className="form-group col-12">
                        <label className="mr-2 mt-1" htmlFor="customCheckDescuento">¿Gratuito?</label>

                        <select className="form-control"
                                value={afectsIgv.find(i => String(i.IdAfectacionIgv === String(item.IdAfectacionIgv))) ? item.IdAfectacionIgv : "-1"}
                                onChange={e => this.props.onChangeCheckBoxGratuito(e, this.props.ItemDescuento)}
                                disabled={this.props.load}>
                                <option key={"afec-igv--1"} value="-1">No</option>
                                {afectsIgv.map(a => <option key={`afec-igv-${a.IdAfectacionIgv}`} value={a.IdAfectacionIgv}>{a.Descripcion.replace('Gravado', '')}</option>)}
                        </select>
                    </div>
                </div>
            </div>
        )
    }
}

export default PreventaModalDescuentos
