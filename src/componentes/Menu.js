import React, { useState , useEffect} from 'react';
import MenuItem from './MenuItem';
import "./styles/Menu.css";
import convertMenuListToMenuTree from '../helpers/convertMenuListToMenuTree';

function Menu() {

	const [menu, setMenu] = useState([]);

	// Al montarse el componente, obtener menú de la api y convertirlo en un objecto jerárquico
	useEffect( () => {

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
      <MenuItem key={menuItem.IdMenu} Nombre={menuItem.Nombre} Ruta={menuItem.Ruta}>
        { menuItem.children.map( item => renderMenuItem(item) ) }
      </MenuItem>
    )
  }

  const menuListToRender = menu.map( menuItem => renderMenuItem(menuItem) );

	return (
    <ul className="p-0 m-0">
      { menuListToRender }
    </ul>
	);
}

export default Menu;