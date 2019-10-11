import React from 'react';
import './App.css';
import { BrowserRouter, Switch, Route } from 'react-router-dom';

import RouterConLogin from "./Middlewares/RouterConLogin"
import RouterConSesion from "./Middlewares/RouterConSesion"
import ClientesListaContainer from './componentes/clientes/ClientesListaContainerN';
import Empleados from './componentes/Empleados/Empleados';
import Sucursales from './componentes/Sucursales/Sucursales';
import EditarEmpleado from './componentes/Empleados/EditarEmpleado';
import AddEmpleado from './componentes/Empleados/AddEmpleado';
import AddSucursales from './componentes/Sucursales/AddSucursal';
import EditSucursales from './componentes/Sucursales/EditSucursal';
import Almacenes from './componentes/Almacenes/Almacenes';
import AlmacenEdit from './componentes/Almacenes/AlmacenEdit';
import AlmacenAdd from './componentes/Almacenes/AlmacenAdd';
import Empresas from './componentes/Empresas';
import EmpresasEdit from './componentes/EmpresasEdit';
import EmpresasConfig from './componentes/EmpresasConfig.js';
import EmpresasConfigFacEl from './componentes/EmpresasConfigFacEl.js';
import EmpresasAdd from './componentes/AddEmpresa';
import EmpresasPrecios from './componentes/empresasComponentes/PreciosMaster.js';
import ClientesNuevo from './componentes/clientes/ClientesNuevo';
import ClientesEditar from './componentes/clientes/ClientesEditar';
import Login from './pages/Login';
import Layout from './Layout';
import Landing from './Landing';
import Productos from './pages/Productos';
import NewProduct from './pages/NewProduct';
import Presentaciones from './pages/Presentaciones';
import AperturarTurnosMovcaja from './componentes/movimientosCaja/AperturarTurnosMovcaja.js';
import turnosDetalle from './componentes/turnosDetalle/turnosDetalle.js';
import PreVentaAdd from './componentes/Preventas/PreVentaAdd';
import "./componentes/styles/@fortawesome/fontawesome-free/css/all.css"

import { Provider } from 'react-redux';
import store from './redux/store';

function App() {
  //const filtro='7';
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Layout>
          <Switch>
            <RouterConSesion exact path="/" component={Landing} />
            <Route exact path="/login" component={Login} />
            <Route exact path="/empleados" component={Empleados} />
            <Route exact path="/empleados/edit/:IdEmpleado" component={EditarEmpleado} />
            <Route exact path="/empleados/add" component={AddEmpleado} />
            <Route exact path="/sucursales" component={Sucursales} />
            <Route exact path="/sucursales/add" component={AddSucursales} />
            <Route exact path="/sucursales/edit/:IdSucursal" component={EditSucursales} />
            <Route exact path="/almacenes" component={Almacenes} />
            <Route exact path="/almacenes/edit/:IdAlmacen" component={AlmacenEdit} />
            <Route exact path="/almacenes/add" component={AlmacenAdd} />
            <Route exact path="/empresas" component={Empresas} />
            <Route exact path="/empresas/edit/:id" component={EmpresasEdit} />
            <Route exact path="/empresas/ed/:id" component={EmpresasEdit} />
            <Route exact path="/empresas/add" component={EmpresasAdd} />
            <Route exact path="/empresas/precios" component={EmpresasPrecios} />
            <Route exact path="/empresas/config/:id" component={EmpresasConfig} />
            <Route exact path="/empresas/configFacEl/:id" component={EmpresasConfigFacEl} />
            <Route exact path="/listaclientes" component={ClientesListaContainer} />
            <Route exact path="/nuevocliente" component={ClientesNuevo} />
            <Route exact path="/cliente/:idcliente/editar" component={ClientesEditar} />
            {/* <Route exact path="/listamenus" component={Menu} /> */}
            <RouterConLogin exact path="/productos" component={Productos} />
            <RouterConLogin exact path="/productos/new" component={NewProduct} />
            <RouterConLogin exact path="/presentaciones/:IdProducto" component={Presentaciones} />
            <Route exact path="/AperturarTurnosMovcaja/" component={AperturarTurnosMovcaja} />
            <Route exact path="/TurnosDetalle/" component={turnosDetalle} />
            <Route exact path="/preVentas/add" component={PreVentaAdd} />
          </Switch>
        </Layout>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
