import React, { useState , useEffect} from 'react';
import MenuItem from './MenuItem';

function Menu() {

	const [menu, setMenu] = useState([]);

	const addMenuItem = (menuItemList, newMenuItem) => {
		return menuItemList.some( (menuItem) => {
			if (menuItem.IdMenu === newMenuItem.IdMenuPadre) {
				menuItem.children.push(newMenuItem);
				return true;
			}
			return addMenuItem(menuItem.children, newMenuItem);
		})
	}
	
	// Obtener menú de la api al montarse
	useEffect( () => {
    const getMenu = async () => {
      const response = await fetch("/api/menus") //api.getMenuList();
      const menuList = await response.json();
      let menuObject = menuList.reduce( (nestedMenu, menuItem) => {
        menuItem.children = [];
        if (menuItem.IdMenuPadre === null) {
          nestedMenu.push(menuItem)
          return nestedMenu;
        }
        const wasAdded = addMenuItem(nestedMenu, menuItem);
        if (!wasAdded) {
          console.log("Hubo un problema al intentar agregar Item al Menú");
          console.log(menuItem);
        }
        return nestedMenu;
      }, [])
      setMenu(menuObject);
    }

    getMenu();
	}, [])

	let renderMenuItem = (menuItem) => {
		return (
      <li key={menuItem.IdMenu}>
        <MenuItem data={menuItem}>
          { menuItem.children.map( (item) => renderMenuItem(item) ) }
        </MenuItem>
      </li>
    )
	}

	return (
    <ul>
      { menu.map( (menuItem) => renderMenuItem(menuItem) ) }
    </ul>
	);
}

export default Menu;