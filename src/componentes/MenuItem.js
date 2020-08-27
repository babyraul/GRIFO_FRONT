import React from 'react';
import { Link } from 'react-router-dom';
import "./styles/Menu.css";
  

function MenuItem({ children, Ruta, Nombre }) {
  
  const itemLink = (
    Ruta === null
    ? <span>{Nombre}</span>
    : <div href="#Menu" data-toggle="collapse"><Link  to={Ruta}>{Nombre}</Link></div>
  )
    // console.log(children)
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

   if(Nombre == "Dashboard")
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