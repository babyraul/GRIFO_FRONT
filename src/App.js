import React from 'react';
import './App.css';
import { BrowserRouter, Switch, Route } from 'react-router-dom';
import Empleados from './componentes/Empleados';
import Productos from './pages/Productos';
import Layout from './Layout';
import NewProduct from './pages/NewProduct';
import Presentaciones from './pages/Presentaciones';
import NewPresentacion from './pages/NewPresentacion';

function App() {
  return (
    <Layout>
      <BrowserRouter>
          <Switch>
            <Route exact path="/api/empleados" component={Empleados} />
            <Route exact path="/productos" component={Productos} />
            <Route exact path="/productos/new" component={NewProduct} />
            <Route exact path="/presentaciones" component={Presentaciones} />
            <Route exact path="/presentaciones/new" component={NewPresentacion} />
          </Switch>
      </BrowserRouter>
    </Layout>
    );
}

export default App;
