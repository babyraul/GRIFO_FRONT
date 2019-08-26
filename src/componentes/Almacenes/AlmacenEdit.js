import React from "react";
import "react-moment";

class AlmacenEdit extends React.Component {
    constructor(){
        super();
        this.state = {
            IdAlmacen:"",
            IdSucursal: "",
            IdEmpleado: "",
            IdEmpresa:"",
            Nombre: "",
            IdUbigeo: "",
            Direccion: "",
            Telefono: "",
            Celular: "",
            Estado: "",
            Valorizacion:"",
            ContMon:"",
            UltimaEntrada:"",
            UltimaSalida:"",
            UltimaTransferencia:"",
            UltimoAjuste:"",
            Clase:"",
            Errores: {
                Nombre: "",
                Telefono: "",
                Celular: "",
                CorreoElectronico: ""
              },
            data: {
                ubigeos: []
            },
            dataEmpleados: {
                empleados: []
            },
            dataSucursales:{
                sucursales:[]
            },
            empleadosPorEmpresa: [],
            ubigeoReg: [],
            ubigeoProv: [],
            ubigeoDis: [],
        }
        this.getAlmacenById = this.getAlmacenById.bind(this);
        // this.getUbigeoById = this.getUbigeoById.bind(this);
        // this.getEmpleados=this.getEmpleados.bind(this)
        // this.getEmpleadoById=this.getEmpleadoById.bind(this)
        // this.getEmpresas = this.getEmpresas.bind(this);
        // this.RegionChange = this.RegionChange.bind(this);
        // this.ProvinciaChange = this.ProvinciaChange.bind(this);
        // this.DistritoChange = this.DistritoChange.bind(this);
        // this.traerEmpleadoPorEmpresa=this.traerEmpleadoPorEmpresa.bind(this)
        // this.traerUbigeoPorProvincia = this.traerUbigeoPorProvincia.bind(this);
        // this.traerUbigeoPorDistrito = this.traerUbigeoPorDistrito.bind(this);
        // this.handleChange = this.handleChange.bind(this);
        // this.editAlmacen = this.editAlmacen.bind(this);
    }

    componentDidMount() {
        const IdAlmacen = this.props.match.params.IdAlmacen;
        this.getAlmacenById(IdAlmacen);
    }

    getAlmacenById(IdAlmacen) {
        //console.log(IdAlmacen);
        fetch(`/api/almacenes/edit/${IdAlmacen}`)
          .then(res => res.json())
          .then(data => {
            console.log(data[0])
            //this.getEmpresas()
            //this.getEmpleados(data[0].IdEmpresa)
            //this.getUbigeo(data[0].IdUbigeo);
            this.setState({
              IdAlmacen: data[0].IdAlmacen,
              IdSucursal: data[0].IdSucursal,
              IdEmpleado: data[0].IdEmpleado,
              Nombre: data[0].Nombre,
              IdUbigeo: data[0].IdUbigeo,
              Direccion: data[0].Direccion,
              Telefono: data[0].Telefono,
              Celular: data[0].Celular,
              Valorizacion: data[0].Valorizacion,
              ContMon: data[0].ContMon,
              UltimaEntrada: data[0].UltimaEntrada,
              Estado: data[0].Estado,
              UltimaSalida:data[0].UltimaSalida,
              UltimaTransferencia:data[0].UltimaTransferencia,
              UltimoAjuste:data[0].UltimoAjuste,
              Clase:data[0].Clase,
              IdEmpresa:data[0].IdEmpresa
            });
          });
      }

    render(){
        return(
            <p>sss</p>
        )
    }
}
export default AlmacenEdit