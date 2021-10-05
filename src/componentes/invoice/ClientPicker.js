import React from "react";
import {BotonAddCliente, BotonSearchCliente} from "../Plantillas/Botones";
import ModalCliente from '../clientes/ClienteModal';
import ClienteNuevo from "../clientes/ClientesNuevo";
import Modal from "../Modal";
import ModalBuscarCliente from "../Preventas/ModalBuscarCliente";

export default class ClientPicker extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            showAddClient: false,
            showSearchClient: false
        }
        this.onSelectClient = this.onSelectClient.bind(this)
    }

    onSelectClient(c) {
        this.setState({showAddClient: false, showSearchClient: false})
        this.props.onSelectClient(c)
    }

    render() {
        return (
            <div>
                <BotonAddCliente
                    onClick={() => this.setState({showAddClient: true})}
                    title="Nuevo Cliente"
                />

                <BotonSearchCliente
                    className="ml-2 mr-2"
                    onClick={() => this.setState({showSearchClient: true})}
                    title="Buscar Cliente en la lista"
                />

                <ModalCliente isOpen={this.state.showAddClient}
                              onClose={() => this.setState({showAddClient: false})}
                              title="NUEVO CLIENTE">

                    <ClienteNuevo onClose={() => this.setState({showAddClient: false})}
                                  AsignarValorDoc={this.onSelectClient}
                    />
                </ModalCliente>

                <Modal title="BUSCAR CLIENTE" isOpen={this.state.showSearchClient}
                       onClose={() => this.setState({showSearchClient: false})}>
                    <ModalBuscarCliente
                        GetCliente={this.onSelectClient}
                    />
                </Modal>

            </div>
        );
    }

}
