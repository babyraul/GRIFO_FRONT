import React from "react";
import DocTypeSelector from "./DocTypeSelector";
import BuscarClientePorDoc from "../Preventas/BuscarClientePorDoc";

export default class PreInvoiceForm extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            payload: {}
        }
    }

    render() {
        const {conf} = this.props;
        return (
            <div className="preventa">
                <div className="encabezado">
                    <DocTypeSelector onChange={(d) => console.log(d)}/>

                    <BuscarClientePorDoc
                        goBack={this.props.history.goBack}
                        DocChange={this.DocChange}
                        Documento={this.state.Documento}
                        setActiveInputDoc={this.setActiveInputDoc}
                        TraerClientePorDoc={this.TraerClientePorDoc}
                        dataCliente={this.state.dataCliente}
                        handleClickNuevo={this.handleClickNuevo}
                        handleClickBuscar={this.handleClickBuscar}
                        handleCloseBuscar={this.handleCloseBuscar}
                        Alias={this.state.Alias}
                        placeholder={this.state.aliasPlaceholder}
                        AliasChange={this.AliasChange}
                    />

                </div>

            </div>
        );
    }

}
