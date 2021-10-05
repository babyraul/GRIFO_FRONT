import React from "react";
import DocTypeSelector from "./DocTypeSelector";
import BuscarClientePorDoc from "../Preventas/BuscarClientePorDoc";
import ClientPicker from "./ClientPicker";
import InvoiceInfoInput from "./InvoiceInfoInput";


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

                    <div>

                        <DocTypeSelector onChange={(d) => console.log(d)}/>

                        <ClientPicker onSelectClient={(c) => console.log(c)}/>

                        <InvoiceInfoInput placeholder={conf.useAliasAsOther ? "Placa (opcional)" : "Alias"}/>

                    </div>

                    

                </div>

            </div>
        );
    }

}
