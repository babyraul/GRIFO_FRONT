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


export default class PreInvoiceForm extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            payload: {}
        }
    }

    render() {
        const {conf} = this.props;
        const {payload} = this.state;

        return (
            // background-color: #01a59c;
            <div className="row">
                <div className="col-sm-6">

                    <div className="row">
                        <div className="col-sm">
                            <DocTypeSelector onChange={(d) => console.log(d)}/>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-sm">
                            <ClientPicker onSelectClient={(c) => console.log(c)}/>
                        </div>
                        <div className="col-sm">
                            <InvoiceInfoInput onChangeInfo={e => console.log(e)}
                                              placeholder={conf.useAliasAsOther ? "Placa (opcional)" : "Alias"}/>
                        </div>
                    </div>


                </div>
                <div className="col-sm-6">

                </div>
            </div>


            // <div className="preventa">
            //     <div className="encabezado">
            //
            //
            //
            //         <div className="preventa__cliente mt-1">
            //
            //
            //             <InvoiceInfoInput onChangeInfo={e => console.log(e)}
            //                               placeholder={conf.useAliasAsOther ? "Placa (opcional)" : "Alias"}/>
            //         </div>
            //
            //     </div>
            //
            //     <ProductPicker/>
            //
            //
            //     <div className="preventa__container_data">
            //
            //         <div className="preventa__cliente2">
            //             {
            //                 "CLIENTE NO REGISTRADO"
            //             }
            //         </div>
            //
            //         <DetallesProductoPreventa
            //             load={this.state.isLoading}
            //             detalles={payload.items}
            //             onSecretKeyPress={this.onSecretKeyPress}
            //             venderConListaPrecios={conf.canSeePrices}
            //             PrecioChange={this.onSelectPrice}
            //             InputCantidadDetalleChange={this.onChangeCantidad}
            //             InputPrecioVentaChange={this.onPriceChange}
            //             RestarCantidadDet={this.onSubstractQuantity}
            //             AgregarCantidadDet={this.onAddQuantity}
            //             RemoveProductoInList={this.onDeleteItem}
            //             handleOpenModalDescuento={() => this.setState({showDiscountModal: true})}
            //             onBlurInputCantidad={() => {
            //             }}
            //             onBlurPrecioVenta={() => {
            //             }}
            //             canUpdatePrice={conf.canUpdatePrice}
            //             canUpdateTotal={conf.canUpdateTotal}
            //             onChangeTotal={this.onChangeTotal}
            //             onBlurTotal={() => {
            //             }}
            //         />
            //
            //     </div>
            //
            //
            //     <Modal isOpen={this.state.showDiscountModal}
            //            onClose={() => this.setState({showDiscountModal: false})}>
            //         <PreventaModalDescuentos
            //             load={this.state.isLoading}
            //             ItemDescuento={this.state.selectedItem}
            //             DescuentoChange={this.onChangeDiscount}
            //             onBlurDescuento={() => {
            //             }}
            //             afectsIgv={this.state.afectsIgv}
            //             onChangeCheckBoxGratuito={this.onChangeAfectGratuita}
            //         />
            //     </Modal>
            //
            // </div>
        );
    }

}
