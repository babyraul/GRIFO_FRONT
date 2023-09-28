
class ComprasExternasListaOld extends React.Component {

    constructor(props) {
        super(props)
        this.state = {
            buscar: "",
            modalIsOpen: false,
            modalIsOpenPDF: false,
            accion: '',
            nroMA_Seleccionado: '',
            loading: true,
            error: null,
            dataLista: [],
            itemmovimientoalmacen: {
                idmovimientoalmacen: null,
                nroserie: '',
            },
            itemproveedor: {
                nomproveedor: '',
                idproveedor: null,
            },
            cabma: {},
            detma: [],
            fechaInicio: moment(new Date()).format('YYYY-MM-DD'),
            fechaFin: moment(new Date()).format('YYYY-MM-DD'),
            totalConComprobante: 0,
            totalSinComprobante: 0,
            sucursales: [],
            almacen: {},
            idSucursal: 0,
            IdAlmacen: 0,
            idMovAlmacen: 0,
            FiltrarSucursal: false,
            user: {},
            extImg: 'png',
            showModalProcesar: false,
            selectedMov: null,
        }
    }

    componentDidMount() {
        this.inicio();
    }

    inicio = async () => {
        this.DatosUser();
        // await this.getSucursales();
    }

    async DatosUser() {
        try {
            const response = await fetch(`/api/configFactElectronica/User`);
            const data = await response.json();
            this.setState({
                idSucursal: data.objuser.IdSucursal,
                IdAlmacen: data.objuser.IdSucursal,
                user: data.objuser,
                extImg: data.extImg
            })
            await this.ValidarRol()
        } catch (error) {
        }
    }

    async ValidarRol() {
        try {
            const response = await fetch(`/api/configFactElectronica/ChangeSucursal`);
            const data = await response.json();
            this.setState({
                FiltrarSucursal: true
            })
        } catch (error) {
            this.setState({
                FiltrarSucursal: false
            })
        }
        await this.getSucursales();
    }

    async getSucursales() {
        const response = await fetch("/api/configFactElectronica/SucursalEmpresa");
        const data = await response.json();
        let idSucursal = this.state.idSucursal;
        let almacen = await this.getAlmacen(idSucursal)
        await this.listaMovimientosAlmacenPorAlmacen(almacen.IdAlmacen);
        this.setState({
            sucursales: data,
            almacen: almacen,
            loading: false,
            IdAlmacen: almacen.IdAlmacen
        })
    }

    listaComprasExternasPorAlmacen = async (id) => {
        // TODO: Listar movimientos
    }

    onClickNuevo = () => {
        this.setState({
            modalIsOpen: true,
            swPrincipal: 1,
            accion: 'Nuevo',
        })
    }

    cambiarAccion = (a) => {
        this.setState({
            accion: a
        })
    }

    handleCloseModal = () => {
        this.setState({
            modalIsOpen: false,
            showModalProcesar: false
        })
    }
    
    render() {
        return <div className='ventas-fpay-section'>
            <div className="pt-3">
                <div className="justify-content-center contenedor-fecha-fpay caja-fondo-blanco-m-2 mt-3">
                    <button
                        // title="Nuevo Movimiento"
                        className="ml-3 btn btn-outline-primary btn-verde-mfp mb-2"
                        type="button"
                        onClick={this.onClickNuevo}>
                        Agregar movimiento
                    </button>
                </div>
            </div>

            {
                this.state.modalIsOpen && this.state.accion === 'Editar' ?
                    <Modal isOpen={this.state.modalIsOpen} onClose={this.handleCloseModal} width='900px'
                            title={`MODIFICAR`}>
                        <CompraExternaEditar IdAlmacen={this.state.IdAlmacen} accion='Editar' cambiarAccion={this.cambiarAccion} listaComprasExternasPorAlmacen={this.listaComprasExternasPorAlmacen}/>
                    </Modal>
                    :
                    <Modal isOpen={this.state.modalIsOpen} onClose={this.handleCloseModal} width='900px'
                            title="Nueva compra externa">
                        <CompraExternaEditar IdAlmacen={this.state.IdAlmacen} accion='Nuevo' cambiarAccion={this.cambiarAccion} listaComprasExternasPorAlmacen={this.listaComprasExternasPorAlmacen} />
                    </Modal>

            }
        </div>
    }

}


// export default ComprasExternasLista;
