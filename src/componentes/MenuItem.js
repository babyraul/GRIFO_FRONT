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
    {/* <div class="panel-group" id="accordion" role="tablist" aria-multiselectable="false">
    <div class="panel panel-default">
        <div class="panel-heading" role="tab" id="headingOne">
             <h4 class="panel-title">
                <a data-toggle="collapse" data-parent="#accordion" href="#collapseOne" aria-expanded="false" aria-controls="collapseOne">
                  Collapsible Group Item #1
                </a>
              </h4>
        </div>
        <div id="collapseOne" class="panel-collapse collapse in" role="tabpanel" aria-labelledby="headingOne">
            <div class="panel-body">.</div>
        </div>
    </div>
</div> */}
      <div>
        {subMenuList}
      </div>
    </>
  );
  else if(Nombre == "Empresa")
  return (
    <>
      <div className="menu__nombrePadre d-flex align-items-center" >
              <div className="menu__nombreIcon collapsed" href="#subMenuEmpresa" /* d-flex w-100 align-items-center justify-content-between */
              data-toggle="collapse"
              aria-expanded="false">
                  <a ><i class="fas fa-building"></i> Empresas                 </a>
              </div>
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
      <div className="menu__nombrePadre d-flex align-items-center">
              <div className="menu__nombreIcon collapsed" href="#subMenuAlmacen"
              data-toggle="collapse"
              aria-expanded="false">
                   <a><i class="fas fa-warehouse"></i> Almacen </a>
              </div>
      </div>
      <div id="subMenuAlmacen" className="collapse subMenus__container">
        {subMenuList}
      </div>
    </>
  );
  else if(Nombre == "Compras")
  return (
    <>
      <div className="menu__nombrePadre d-flex align-items-center"
            >
              <div className="menu__nombreIcon collapsed"  href="#subMenuCompras"
            data-toggle="collapse"
            aria-expanded="false">
                   <a><i className="fas fa-truck"></i> Compras </a>
              </div>
      </div>
      <div id="subMenuCompras" className="collapse subMenus__container">
        {subMenuList}
      </div>
    </>
  );
  else if(Nombre == "Configuraciones")
  return (
    <>
      <div className="menu__nombrePadre d-flex align-items-center">
              <div className="menu__nombreIcon collapsed" href="#subMenuAdministracion"
            data-toggle="collapse"
            aria-expanded="false">
                   <a><i class="fas fa-tools"></i> Administración </a>
              </div>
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
            aria-expanded="false"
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
      <div className="menu__nombrePadre d-flex align-items-center">
              <div className="menu__nombreIcon collapsed"  href="#subMenuKardex"
            data-toggle="collapse"
            aria-expanded="false">
                   <a><i className="fas fa-truck"></i> Stock </a>
              </div>
      </div>
      <div id="subMenuKardex" className="collapse subMenus__container">
        {subMenuList}
      </div>
    </>
  );
  else if(Nombre == "Ventas")
  return (
    <>
      <div className="menu__nombrePadre d-flex align-items-center">
              <div className="menu__nombreIcon collapsed"href="#subMenuVentas"
            data-toggle="collapse"
            aria-expanded="false">
                   <a><i class="fas fa-shopping-cart"></i> Ventas </a>
              </div>
      </div>
      <div id="subMenuVentas" className="collapse subMenus__container"> {/*pb-2*/}
        {subMenuList}
      </div>
    </>
  );
  
  else if(Nombre == "Venta Rapida")
  return (
    <>
      <div className="menu__nombrePadre d-flex align-items-center">
              ・ <div className="menu__nombreIcon collapsed" href="#subMenuVentaRapida"
            data-toggle="collapse"
            aria-expanded="false">
                  
                  <a style={{fontSize:"16px"}}>
         {itemLink} </a>
              </div>
         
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