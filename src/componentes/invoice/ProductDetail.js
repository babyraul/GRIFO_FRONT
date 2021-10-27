import React from "react";
import DetallesProductoPreventa from "../Preventas/DetallesProductoPreventa";
import PreventaModalDescuentos from "../Preventas/PreventaModalDescuentos";
import Modal from "../Modal";
import ProductPicker from "./ProductPicker";

export default class ProductDetail extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            details: [],
            isLoading: false,
            showDiscountModal: false,
            selectedItem: null,
        }
    }

    onSecretKeyPress() {

    }

    onSelectPrice() {

    }

    onChangeCantidad() {

    }

    onPriceChange() {

    }

    onAddQuantity() {

    }

    onSubstractQuantity() {

    }

    onDeleteItem() {

    }

    onChangeDiscount() {

    }

    onChangeTotal() {

    }

    render() {
        return (
            <>

            </>
        );
    }

}
