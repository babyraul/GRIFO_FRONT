import React from 'react';
import { Link } from 'react-router-dom';
import "./styles/Menu.css";

function MenuItem({ children, Ruta, Nombre }) {

  const itemLink = (
    Ruta === null
    ? <span>{Nombre}</span>
    : <div href="#Menu" data-toggle="collapse"><Link  to={Ruta}>{Nombre}</Link></div>
  )

  const subMenuList = (
    children.length === 0
    ? null
    : (
        <ul className="pl-4">
          {children}
        </ul>
      )
  )


  

//   if(Nombre == "Empresa")
//   return (
//     <>
//       <div className="menu__nombre d-flex align-items-center" href="#subMenuEmpresa"
//             data-toggle="collapse"
//             aria-expanded="true"
//             // onClick={e => SubMenuEmpresa()}
//             >
//          <h5><i className="fas fa-truck"></i> Empresas</h5>
//       </div>
//       <div id="subMenuEmpresa" className="collapse">
//         {subMenuList}
//       </div>
//     </>
//   );
//   else if(Nombre == "Gestión de Usuarios y Permisos")
//   return (
//     <>
//       {/* <div hidden className="menu__nombre d-flex align-items-center"> */}
//         {/* <i className="fas fa-truck"></i>
//         {itemLink} */}
//       {/* </div> */}
//       <div id="subMenuEmpresa" className="collapse">
//         {subMenuList}
//       </div>
//     </>
//   );
// else {
  return (
    <>
      <div className="menu__nombre d-flex align-items-center">
      ・
        {itemLink}
      </div>
      {subMenuList}
    </>
  );
// }
}

export default MenuItem;