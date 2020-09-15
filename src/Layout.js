import React, { useEffect, useState } from 'react';
import Menu from './componentes/Menu';
import Navbar from './componentes/Navbar';
import "./componentes/styles/Menu.css";
import useFetch from './helpers/useFetch';
import convertMenuListToMenuTree from './helpers/convertMenuListToMenuTree';
import { comprobarPermisos } from "contatrib-utils"
import { Link } from 'react-router-dom';
import Soporte from "./componentes/images/soporte.png";
import Manual from "./componentes/images/Manual.png";

function Layout({ children, sesion }) {

  const menuList = useFetch("/api/menus");
  const [menuTree, setMenuTree] = useState([]);

  // Al montarse el componente convertir *menuList* en un objecto jerárquico
  useEffect( () => {
    if (menuList === null) return
    const menuListFiltered = menuList.filter( ({IdMenu}) => comprobarPermisos([{IdMenu}], sesion.RolesPermisos, sesion.IdEmpresa) );
    const menuTree = convertMenuListToMenuTree(menuListFiltered);
    setMenuTree(menuTree);
  }, [menuList])

  return (
    <>
      <Navbar {...{menuList}} />
      <div className="d-flex justify-content-start h-100">
        <div id="Menu" className="pt-3 pb-3 pl-3 pr-1 align-self-stretch vh-height-overflow collapse">
          <div className="menuCompleto">
            <div className="menuDesplegable">
              <Menu menu={menuTree} />
            </div>
            <div className="menuFijo align-items-center">
              <div className="menu__nombre p-0 align-items-center">
                <img className="IconAlmacen" src={Manual} alt="Opciones" />
                <Link to="/">Manual</Link>
              </div>
              <div className="menu__nombre p-0 align-items-center">
                <img className="IconAlmacen" src={Soporte} alt="Opciones" />
                <Link to="/">Soporte</Link>
              </div>
            </div>
          </div>
        </div>
        <div className="w-100 vh-height-overflow">
          {children}
        </div>
      </div>
    </>
  );
}

export default Layout;
