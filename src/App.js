import React from 'react';
import './App.css';
import { BrowserRouter, Switch, Route } from 'react-router-dom';
//import Empleados from './componentes/Empleados';
import ClientesListaContainer from './componentes/clientes/ClientesListaContainer';
import ClientesNuevo from './componentes/clientes/ClientesNuevo';
import ClientesEditar from './componentes/clientes/ClientesEditar';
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
          </Switch>
      </BrowserRouter>
    </Layout>
    );
}

export default App;
