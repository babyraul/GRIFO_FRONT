import React from "react";
import DocTypeSelector from "./DocTypeSelector";
import BuscarClientePorDoc from "../Preventas/BuscarClientePorDoc";
import ClientPicker from "./ClientPicker";
import InvoiceInfoInput from "./InvoiceInfoInput";
import ProductPicker from "./ProductPicker";
import ProductDetail from "./ProductDetail";
import DetallesProductoPreventa from "../Preventas/DetallesProductoPreventa";
import Modal from "../Modal";
import PreventaModalDescuentos from "../Preventas/PreventaModalDescuentos";
import PreInvoiceSubForm from "./PreInvoiceSubForm";


export default class PreInvoiceForm extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            payload: {items: []}
        }
    }

    render() {
        const {conf} = this.props;
        const {payload} = this.state;

        return (
            <div className="preventa">
                <PreInvoiceSubForm conf={conf}/>

            </div>
        );
    }

}
