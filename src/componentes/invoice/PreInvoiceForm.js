import React from "react";
import DocTypeSelector from "./DocTypeSelector";
import BuscarClientePorDoc from "../Preventas/BuscarClientePorDoc";
import ClientPicker from "./ClientPicker";
import InvoiceInfoInput from "./InvoiceInfoInput";
import ProductPicker from "./ProductPicker";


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

                    <div className="preventa__cliente mt-1">

                        <ClientPicker onSelectClient={(c) => console.log(c)}/>

                        <InvoiceInfoInput onChangeInfo={e => console.log(e)}
                                          placeholder={conf.useAliasAsOther ? "Placa (opcional)" : "Alias"}/>
                    </div>


                    <ProductPicker onSelectItem={e => console.log(e)}/>


                </div>

            </div>
        );
    }

}
