import React from 'react';
import { Link } from 'react-router-dom';
import "./styles/Menu.css";

function MenuItem({ children, Ruta, Nombre }) {

  const itemLink = (
    Ruta === null
    ? <span>{Nombre}</span>
    : <div href="#Menu" data-toggle="collapse"><Link  to={Ruta}>{Nombre}</Link></div>
  )
    console.log(children)
  const subMenuList = (
    children.length === 0
    ? null
    : children[0].props.Nombre != 'Empresa'?(
        <ul className="pl-4">
          {children}
        </ul>
      ) :
      <ul className="pl-0">
          {children}
        </ul>
  )

  if(Nombre == "Administrador")
  return (
    <>
      <div>
        {subMenuList}
      </div>
    </>
  );
  else if(Nombre == "Empresa")
  return (
    <>
      <div className="menu__nombrePadre d-flex align-items-center" href="#subMenuEmpresa"
            data-toggle="collapse"
            aria-expanded="true"
            >
         <h5><i class="fas fa-building"></i> Empresas </h5>
      </div>
      <div id="subMenuEmpresa" className="collapse subMenus__container">
        {subMenuList}
      </div>
    </>
  );
  else if(Nombre == "Empresas")
  return (
    <>
      <div className="menu__nombre p-0 d-flex align-items-center">
      ・
      {/* <span>Reg. Empresas</span> */}
      <Link  to={Ruta}>Reg. Empresas</Link>
      </div>
      <div id="subMenuEmpresa" className="collapse subMenus__container">
        {subMenuList}
      </div>
    </>
  );
  
  else if(Nombre == "Empresasss")
  return (
    <>
      
      <div id="subMenuEmpresa" className="collapse subMenus__container">
        {subMenuList}
      </div>
    </>
  );
  else if(Nombre == "Puntos de Ventas")
  return (
    <>
      <div className="menu__nombre d-flex align-items-center">
      ・
      <Link  to={Ruta}>P/V Cajas</Link>
      </div>
      <div id="subMenuEmpresa" className="collapse subMenus__container">
        {subMenuList}
      </div>
    </>
  );

  else if(Nombre == "Registrar Empresa")
  return (
    <>
      
      <div id="subMenuEmpresa" className="collapse subMenus__container">
        {subMenuList}
      </div>
    </>
  );
  else if(Nombre == "Gestión de Usuarios y Permisos")
  return (
    <>
      {/* <div hidden className="menu__nombre d-flex align-items-center"> */}
        {/* <i className="fas fa-truck"></i>
        {itemLink} */}
      {/* </div> */}
      <div id="subMenuEmpresa" className="collapse subMenus__container">
        {subMenuList}
      </div>
    </>
  );
  else if(Nombre == "Almacén")
  return (
    <>
      <div className="menu__nombrePadre d-flex align-items-center" href="#subMenuAlmacen"
            data-toggle="collapse"
            aria-expanded="true"
            >
         <h5><i class="fas fa-warehouse"></i> Almacen </h5>
      </div>
      <div id="subMenuAlmacen" className="collapse subMenus__container">
        {subMenuList}
      </div>
    </>
  );
  else if(Nombre == "Compras")
  return (
    <>
      <div className="menu__nombrePadre d-flex align-items-center" href="#subMenuCompras"
            data-toggle="collapse"
            aria-expanded="true"
            >
         <h5><i className="fas fa-truck"></i> Compras </h5>
      </div>
      <div id="subMenuCompras" className="collapse subMenus__container">
        {subMenuList}
      </div>
    </>
  );
  else if(Nombre == "Configuraciones")
  return (
    <>
      <div className="menu__nombrePadre d-flex align-items-center" href="#subMenuAdministracion"
            data-toggle="collapse"
            aria-expanded="true"
            >
         <h5><i class="fas fa-tools"></i> Administración </h5>
      </div>
      <div id="subMenuAdministracion" className="collapse subMenus__container">
        {subMenuList}
      </div>
    </>
  );
  else if(Nombre == "Dashboard")
  return (
    <>
      <div className="menu__nombrePadre d-flex align-items-center"
            data-toggle="collapse"
            aria-expanded="true"
            >
         <h5><i class="fas fa-chart-line"></i> <Link to={Ruta}>Dashboard</Link> </h5>
      </div>
      {/* <div id="subMenuAdministracion" className="collapse">
        {subMenuList}
      </div> */}
    </>
  );
  else if(Nombre == "Kardex")
  return (
    <>
      <div className="menu__nombrePadre d-flex align-items-center" href="#subMenuKardex"
            data-toggle="collapse"
            aria-expanded="true"
            >
         <h5><i className="fas fa-truck"></i> Stock </h5>
      </div>
      <div id="subMenuKardex" className="collapse subMenus__container">
        {subMenuList}
      </div>
    </>
  );
  else if(Nombre == "Ventas")
  return (
    <>
      <div className="menu__nombrePadre d-flex align-items-center" href="#subMenuVentas"
            data-toggle="collapse"
            aria-expanded="true"
            >
         <h5><i class="fas fa-shopping-cart"></i> Ventas </h5>
      </div>
      <div id="subMenuVentas" className="collapse subMenus__container">
        {subMenuList}
      </div>
    </>
  );
  
  else if(Nombre == "Venta Rapida")
  return (
    <>
      <div className="menu__nombrePadre d-flex align-items-center" href="#subMenuVentaRapida"
            data-toggle="collapse"
            aria-expanded="true"
            >
         ・
         {itemLink} 
      </div>
      <div id="subMenuVentaRapida" className="collapse subSubMenus__container">
        {subMenuList}
      </div>
    </>
  );
else {
  return (
    <>
      <div className="menu__nombre d-flex align-items-center">
      ・
        {itemLink}
      </div>
      {subMenuList}
    </>
  );
}
}

export default MenuItem;