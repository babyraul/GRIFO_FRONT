import React, { useState , useEffect} from 'react';
import MenuItem from './MenuItem';
import "./styles/Menu.css";

function Menu() {

	const [menu, setMenu] = useState([]);

	// Al montarse el componente, obtener menú de la api y convertirlo en un objecto jerárquico
	useEffect( () => {

    const insertMenuItemToMenuTree = (menuTree, newMenuItem) => {
      return menuTree.some( menuItem => {
        if (menuItem.IdMenu === newMenuItem.IdMenuPadre) {
          menuItem.children.push(newMenuItem);
          return true;
        }
        return insertMenuItemToMenuTree(menuItem.children, newMenuItem);
      })
    }

    const convertMenuListToMenuTree = menuList => {
      // Aqui estoy creando la estructura básica para que parezca un MenuItem con IdMenu nulo
      // que va a servir como contenedor para todos los MenuItems que tengan el IdMenuPadre nulo
      // dentro de la función insertMenuItemToMenuTree
      let menuTreeHelper = [ { IdMenu: null, children: [] } ];

      menuList.forEach( menuItem => {
        menuItem.children = [];
        const wasAdded = insertMenuItemToMenuTree(menuTreeHelper, menuItem)
        if (!wasAdded) {
          console.log("No se encontró el padre del Menú");
          console.log(menuItem);
        }
      });
      return menuTreeHelper[0].children;
    }

    const getMenu = async () => {
      const response = await fetch("/api/menus") //api.getMenuList();
      const menuList = await response.json();
      let menuTree = convertMenuListToMenuTree(menuList);
      setMenu(menuTree);
    }

    getMenu();
    
	}, [])

	let renderMenuItem = menuItem => {
		return (
      <MenuItem key={menuItem.IdMenu} name={menuItem.Nombre} ruta={menuItem.Ruta}>
        { menuItem.children.map( item => renderMenuItem(item) ) }
      </MenuItem>
    )
  }

  const menuListToRender = menu.map( menuItem => renderMenuItem(menuItem) );

	return (
    <ul >
      { menuListToRender }
    </ul>
	);
}

export default Menu;