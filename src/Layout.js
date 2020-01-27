import React, { useEffect, useState } from 'react';
import Menu from './componentes/Menu';
import Navbar from './componentes/Navbar';
import useGetSesion from "./helpers/useGetSesion";
import "./componentes/styles/Menu.css";
import useFetch from './helpers/useFetch';
import convertMenuListToMenuTree from './helpers/convertMenuListToMenuTree';

function Layout({ children }) {

  const menuList = useFetch("/api/menus");
  const [menuTree, setMenuTree] = useState([]);

  // Al montarse el componente convertir *menuList* en un objecto jerárquico
  useEffect( () => {
    if (menuList === null) return
    const menuTree = convertMenuListToMenuTree(menuList);
    setMenuTree(menuTree);
  }, [menuList])

  useGetSesion(); // Obtener la sesion y guardarla en la store de Redux

  return (
    <>
      <Navbar {...{menuList}} />
      <div className="d-flex justify-content-start h-100">
        <div id="Menu" className="p-3 align-self-stretch vh-height-overflow collapse">
          <Menu menu={menuTree} />
        </div>
        <div className="w-100 vh-height-overflow">
          {children}
        </div>
      </div>
    </>
  );
}

export default Layout;