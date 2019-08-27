import React from 'react';
import './App.css';
import { BrowserRouter, Switch, Route } from 'react-router-dom';
import Empleados from './componentes/Empleados/Empleados';
import EditarEmpleado from './componentes/Empleados/EditarEmpleado';
import AddEmpleado from './componentes/Empleados/AddEmpleado';
import Empresas from './componentes/Empresas';
import EmpresasEdit from './componentes/EmpresasEdit';
import EmpresasConfig from './componentes/EmpresasConfig.js';
import EmpresasConfigFacEl from './componentes/EmpresasConfigFacEl.js';
import EmpresasAdd from './componentes/AddEmpresa';
import ClientesListaContainer from './componentes/clientes/ClientesListaContainer';
import ClientesNuevo from './componentes/clientes/ClientesNuevo';
import ClientesEditar from './componentes/clientes/ClientesEditar';
import Layout from './Layout';
import Landing from './Landing';

function App() {
  //const filtro='7';
  return (
    <BrowserRouter>
      <Layout>
          <Switch>
            <Route exact path="/" component={Landing} />
            <Route exact path="/empleados" component={Empleados} />
            <Route exact path="/empleados/edit/:IdEmpleado" component={EditarEmpleado} />
            <Route exact path="/empleados/add" component={AddEmpleado} />
            <Route exact path="/empresas" component={Empresas} />
            <Route exact path="/empresas/edit/:id" component={EmpresasEdit} />
            <Route exact path="/empresas/ed/:id" component={EmpresasEdit} />
            <Route exact path="/empresas/add" component={EmpresasAdd} />
            <Route exact path="/empresas/config/:id" component={EmpresasConfig} />
            <Route exact path="/empresas/configFacEl/:id" component={EmpresasConfigFacEl} />
            <Route exact path="/listaclientes" component={ClientesListaContainer} />
            <Route exact path="/nuevocliente" component={ClientesNuevo} />
            <Route exact path="/cliente/:idcliente/editar" component={ClientesEditar} />
          </Switch>
      </Layout>
    </BrowserRouter>
    );
}

export default App;
