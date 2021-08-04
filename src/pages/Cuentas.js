export default class Cuentas extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            isLoading: false
        }
    }

    componentDidMount() {

    }

    async fetchCuentas() {
        this.setState({isLoading: false})
        let res = await fetch('/api/cuentas')
    }

    render() {
        return (
            <div className="row">

            </div>
        );
    }
}
