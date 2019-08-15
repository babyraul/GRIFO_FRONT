import React from 'react';
import './App.css';
import { BrowserRouter, Switch, Route } from 'react-router-dom';
import Empleados from './componentes/Empleados/Empleados';
import Sucursales from './componentes/Sucursales/Sucursales';
import EditarEmpleado from './componentes/Empleados/EditarEmpleado';
import AddEmpleado from './componentes/Empleados/AddEmpleado';
import AddSucursales from './componentes/Sucursales/AddSucursal';
import Layout from './Layout';

function App() {
  return (
    <Layout>
      <BrowserRouter>
          <Switch>
            <Route exact path="/empleados" component={Empleados} />
            <Route exact path="/empleados/edit/:IdEmpleado" component={EditarEmpleado} />
            <Route exact path="/empleados/add" component={AddEmpleado} />
            <Route exact path="/sucursales" component={Sucursales} />
            <Route exact path="/sucursales/add" component={AddSucursales} />
          </Switch>
      </BrowserRouter>
    </Layout>
    );
}

export default App;
