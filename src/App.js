import React from 'react';
import './App.css';
import { BrowserRouter, Switch, Route } from 'react-router-dom';
//import Empleados from './componentes/Empleados';
import ClientesListaContainer from './componentes/clientes/ClientesListaContainerN';
import ClientesNuevo from './componentes/clientes/ClientesNuevo';
import ClientesEditar from './componentes/clientes/ClientesEditar';
import Menu from './componentes/clientes/Menu.js';
import Layout from './Layout';

function App() {
  //const filtro='7';
  return (
    <Layout>
      <BrowserRouter>
          <Switch>
            <Route exact path="/listaclientes" component={ClientesListaContainer} />
            <Route exact path="/nuevocliente" component={ClientesNuevo} />
            <Route exact path="/cliente/:idcliente/editar" component={ClientesEditar} />
            <Route exact path="/listamenus" component={Menu} />
          </Switch>
      </BrowserRouter>
    </Layout>
    );
}

export default App;
