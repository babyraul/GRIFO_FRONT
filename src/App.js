import React from 'react';
import './App.css';
import { BrowserRouter, Switch, Route } from 'react-router-dom';
import Empleados from './componentes/Empleados';
import Empresas from './componentes/Empresas';
import EmpresasEdit from './componentes/EmpresasEdit';
import EmpresasAdd from './componentes/AddEmpresa';
import Layout from './Layout';

function App() {
  return (
    <Layout>
      <BrowserRouter>
          <Switch>
            <Route exact path="/api/empleados" component={Empleados} />
            <Route exact path="/empresas" component={Empresas} />
            <Route exact path="/empresas/edit/:id" component={EmpresasEdit} />
            <Route exact path="/empresas/ed/:id" component={EmpresasEdit} />
            <Route exact path="/empresas/add" component={EmpresasAdd} />
          </Switch>
      </BrowserRouter>
    </Layout>
    );
}

export default App;
