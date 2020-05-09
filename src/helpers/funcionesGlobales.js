import matchSorter from "match-sorter";

export const loadLogoByRUC = async (RUC, tipoImagen) => {
  return new Promise((resolve) => {
    let img = new Image();
    img.onload = () => resolve(img);
    //img.crossOrigin = "anonymous";
    img.src = `${process.env.REACT_APP_API_FACTURADOR_URL}/download/img/${RUC}/${tipoImagen}`;
  });
};

export const loadImagePublic = (url) =>
  fetch(url)
    .then((response) => response.blob())
    .then(
      (blob) =>
        new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        })
    );


export const getLoadImage = (url) => {
  return new Promise((resolve) => {
    let img = new Image();
    img.onload = () => resolve(img);
    //img.crossOrigin = "anonymous";
    img.src = url;
  });
};

/**
 * Devuelve un simple objeto de configuracion de columna para React Table
 *
 * @param {String} key - Nombre exacto del atributo del objeto
 * @param {String} NombreMostrar - Nombre que se va a mostrar en el header de la tabla
 * @param {Object} style - Estilos a aplicar a columna
 */
export const simpleReactTableColumn = (
  key,
  NombreMostrar = key,
  style = { alignSelf: "center", paddingInline: "20px" }
) => {
  return {
    Header: NombreMostrar,
    accessor: key,
    filterMethod: (filter, rows) =>
      matchSorter(rows, filter.value, { keys: [key] }),
    filterAll: true,
    style: style,
  };
};
