import React from 'react'
import ReactTable from "react-table";
import "react-table/react-table.css";
import matchSorter from 'match-sorter';
import { BotonAddPequeño } from '../Plantillas/Botones';


class NotasCDListRVSearch extends React.Component {
    
    constructor(){
        super()
        this.state={
            loading: true,
            error: null,

            rowEdit: null,
            selectedRowIndex: [],
            selectionChanged: false,

            dataLista: undefined
        }
    }

    async componentDidMount(){
        await this.lista()
    }

    lista = async () => {
        try {
            debugger
            this.setState({ loading: true, error: null });
            var idemp = 2
            const response = await fetch(`/api/notascd/listrv/${idemp}`)
            const data = await response.json();

            this.setState({
                dataLista: data
            })

        }catch(error){
            this.setState({ loading: false, error: error });
        }
    }

    ClickSeleccionar = (reg) => {
        debugger
        this.props.form.SerieCE = reg.Serie;
        this.props.form.NumeroCE = reg.NumeroComprobante;
        this.props.form.IdTurnoCaja = reg.IdTurnoCaja;
        this.props.form.IdRegistroVenta = reg.IdRegistroVenta;
        this.props.form.FechaEmisionCE = reg.FechaEmision;
        // this.props.form.IdSucursal = 0 ;
        this.props.onClose();
    }

    render(){
        debugger
        if(this.state.error){
            return `Error: ${this.state.error.message}`;
        }

        if(this.state.loading === true && this.state.dataLista === undefined){
            return <p>cargando...</p>;
        }
        
        return (
                <div>
                    <div className="form-row">
                        <div className="col">
                            <ReactTable
                                //  width='100%'   
                                data={this.state.dataLista}
                                filterable
                                defaultFilterMethod={(filter, row) =>
                                    String(row[filter.id]) === filter.value}
                                columns={[
                                    {
                                    columns: [
                                        {
                                            Header: "Serie",
                                            id:"Serie",
                                            // accessor: "NombreCliente",
                                            width:'100',
                                            accessor: d => d.Serie,
                                            filterMethod: (filter, rows) =>
                                                matchSorter(rows, filter.value, { keys: ["Serie"] }),
                                            filterAll: true,
                                            // getProps: (state, rowInfo, column) => {
                                            //     return {
                                            //         style: {
                                            //             background: rowInfo && rowInfo.row.Estado === 'Por Procesar' ? '#FEEBEB' : null,
                                            //         },
                                            //     };
                                            // },
                                        },
                                        {
                                                Header: "Numero",
                                                id:"NumeroComprobante",
                                                // accessor: "NroTipoDocumento",
                                                width:'100',
                                                accessor: d => d.NumeroComprobante,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, { keys: ["NumeroComprobante"] }),
                                                filterAll: true,
                                                // getProps: (state, rowInfo, column) => {
                                                //     return {
                                                //         style: {
                                                //             background: rowInfo && rowInfo.row.Estado === 'Por Procesar' ? '#FEEBEB' : null,
                                                //             textAlign: "center"
                                                //         },
                                                //     };
                                                // },
                                            },
                                            
                                            {
                                                Header: "Fecha Emisión",
                                                id:"FechaEmision",
                                                // accessor: "NombreCliente",
                                                width:'200',
                                                accessor: d => d.FechaEmision,
                                                filterMethod: (filter, rows) =>
                                                    matchSorter(rows, filter.value, { keys: ["FechaEmision"] }),
                                                filterAll: true,
                                                // getProps: (state, rowInfo, column) => {
                                                //     return {
                                                //         style: {
                                                //             background: rowInfo && rowInfo.row.Estado === 'Por Procesar' ? '#FEEBEB' : null,
                                                //         },
                                                //     };
                                                // },
                                            },

                                            {
                                                Header: "Acciones",
                                                accessor: "IdRegitroVenta",
                                                // headerClassName:'card-header bg-dark text-white',
                                                width:'70',
                                                filterable: false,
                                                Cell: (f) => {
                                                    if(!f){
                                                        return null
                                                    }
                                                    return(
                                                        <div align='rigth'>
                                                                <BotonAddPequeño 
                                                                    className="mr-2"
                                                                    id={f.value} 
                                                                    onClick={
                                                                        ()=>{
                                                                            this.ClickSeleccionar(f.original)
                                                                        }
                                                                    } 
                                                                    title="Seleccionar" 
                                                                />
                                                        </div>
                                                    )                                            
                                                },
                                            },
                                        ]
                                    },
                                ]}
                                
                                defaultPageSize={10}
                                showPagination={false}
                                className="-striped -highlight"
                                style={{
                                    width: "500px",
                                    height: "250px",
                                    fontSize: "12px"
                                }}    
                                
                                // getTrProps={(state, rowInfo) => {
                                //     if (rowInfo && rowInfo.row) {
                                //       return {
                                //         onClick: e => {
                                //           console.log("inside");
                        
                                //           if (rowInfo.index != this.state.rowEdit) {
                                //             this.setState({
                                //               rowEdit: rowInfo.index,
                                //               selectedRowIndex: rowInfo.original,
                                //               selectionChanged: this.state.selectionChanged
                                //                 ? false
                                //                 : true
                                //             });
                                //           } else {
                                //             this.setState({
                                //               rowEdit: null
                                //             });
                                //           }
                                //           console.log(rowInfo.index);
                                //           console.log(this.state.rowEdit);
                                //         },
                                //         style: {
                                //           background:
                                //             rowInfo.index === this.state.rowEdit ? "#00afec" : "white",
                                //           color:
                                //             rowInfo.index === this.state.rowEdit ? "white" : "black"
                                //         }
                                //       };
                                //     } else {
                                //       return {};
                                //     }
                                //   }}
                                
                            />
                        </div>

                    </div>
                    {/* <div className="form-row mt-1">
                        <div className="col">
                            <div className="alert alert-success" style={{fontSize: "11px"}}>
                                { this.state.selectedRowIndex.Numero? 
                                        `${this.state.selectedRowIndex.Numero} :: ${this.state.selectedRowIndex.NombreProveedor}`
                                        :
                                        ''
                                }
                            </div>
                        </div>
                    </div>
                    <div className="form-row justify-content-center">
                            <button type="button" 
                                    className="btn btn-info" 
                                    onClick={this.props.handleSubmit}
                            >
                                    Seleccionar
                            </button>
                    </div> */}
                </div>
            )
    }
    
}

export default NotasCDListRVSearch