import matchSorter from "match-sorter";

export const loadLogoByRUC = async(RUC,tipoImagen) => {
    const response = await fetch(``);
    const data = response
    return new Promise(resolve => {
      let img = new Image();
      img.onload = () => resolve(img);
      img.crossOrigin = "anonymous";
      img.src = `${process.env.REACT_APP_API_FACTURADOR_URL}/download/img/${RUC}/${tipoImagen}`;
    });
  }
  
  export const loadImagePublic = (url)=> {
    return new Promise(resolve => {
      let img = new Image();
      img.onload = () => resolve(img);
      img.crossOrigin = "anonymous";
      img.src = url;
    });
  }

  /**
   * Devuelve un simple objeto de configuracion de columna para React Table
   * 
   * @param {String} key - Nombre exacto del atributo del objeto
   * @param {String} NombreMostrar - Nombre que se va a mostrar en el header de la tabla
   * @param {Object} style - Estilos a aplicar a columna
   */
  export const simpleReactTableColumn = (key, NombreMostrar=key, style={ alignSelf: "center", paddingInline: "20px" }) => {
    return {
      Header: NombreMostrar,
      accessor: key,
      filterMethod: (filter, rows) =>
        matchSorter(rows, filter.value, { keys: [key] }),
      filterAll: true,
      style: style
    }
  }
 