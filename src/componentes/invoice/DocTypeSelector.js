import React from "react";
import {BOLETA, FACTURA, VALE} from "../../Global";

const docs = [
    {key: FACTURA, isActive: false, name: "Factura"},
    {key: BOLETA, isActive: true, name: "Boleta"},
    {key: VALE, isActive: false, name: "Vale"}
]

export default class DocTypeSelector extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            docs: docs
        }
        this.onSelect = this.onSelect.bind(this)
    }

    componentDidMount() {
        this.props.onChange(this.state.docs.find(d => d.isActive))
    }

    onSelect(e) {
        const value = e.target.getAttribute('value')
        const tmpDocs = this.state.docs.map(d => {
            return {...d, isActive: String(d.key) === String(value)}
        })
        this.setState({docs: tmpDocs})
        this.props.onChange(tmpDocs.find(d => d.isActive))
    }

    render() {
        return (
            <div className="preventa__tipo--comprobante">
                {this.state.docs.map(d =>
                    <button
                        key={d.key}
                        type="button"
                        className={
                            d.isActive
                                ? "preventa__tipo--comprobante--item--active2"
                                : "preventa__tipo--comprobante--item2"
                        }
                        value={d.key}
                        onClick={this.onSelect}
                    >
                        {d.name}
                    </button>
                )}
            </div>
        );
    }
}
