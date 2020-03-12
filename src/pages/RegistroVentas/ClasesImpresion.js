export class Style {
    constructor(size, type, lineHeightFactor = 1.15, align='left') {
      this.size = size;
      this.type = type;
      this.lineHeightFactor = lineHeightFactor;
      this.align = align;
    }
  }
 export class Section {
   /**
    * @param {JsPDF} doc - Objeto JsPDF
    * @param {Number} x - Coordenada X inicial, borde izquierdo
    * @param {Number} y - Coordenada Y inicial, borde superior
    * @param {Style} style - Instancia de Clase `Style`
    * @param {Number} width - ancho de la Sección
    * @param {Number} height - *No se usa aún* alto de la Sección
    * @param {Number} paddingX - margen interno horizontal. *Solo se utiliza para dar margen al dibujar borde*
    * @param {Number} paddingY - margen interno vertical. *Solo se utiliza para dar margen al dibujar borde*
    */
    constructor(
      doc,
      x,
      y,
      style,
      width = null,
      height = null,
      paddingX = 0,
      paddingY = paddingX
    ) {
      this.doc = doc;
      this.style = style;
      this.paddingX = paddingX;
      this.paddingY = paddingY;

      // Coordenadas donde se va a escribir
      this.x = x + paddingX;
      this.y = y + paddingY + this.doc.getTextDimensions("T").h;  // Se le resta la altura de una linea de texto ya que `doc.text()` escribe desde la Coord-Y hacia arriba.;
      this.width = width && width - this.paddingX * 2;
      if (!this.width) this.fluidWidth = 0;
      // this.height = height && height - this.paddingY * 2;

      // Coordenadas límites de la Sección
      this.startX = x;
      this.startY = y;
      this.endX = this.startX + width;  // En muchos casos `width` es `null`, y `endX` se va actualizando conforme se va escribiendo
      this.endY = this.startY + height; // En muchos casos `height` es `null`, y `endY` se va actualizando conforme se va escribiendo
    }
    /**
     * Escribe un texto o lista de textos dentro de la Sección.
     * Si es una lista de texto, cada texto se imprime en una linea nueva.
     * Si la Sección se construyó con un `width`, los textos que sobrepasan ese ancho
     * se imprime el excedente en una linea nueva.
     * 
     * @param {String|Array<String>} data - texto o lista de textos que se van a escribir
     * @param {Style} style - *Opcional*. Usar este estilo en lugar del principal de la Sección
     */
    write(data, style=this.style) {
      const textList = typeof data === "string" ? [data] : data;
      textList.forEach(text => {
        if (text === null) return;

        // Activar estilos
        const { size, type, lineHeightFactor, align } = style;
        this.doc.setFontSize(size);
        this.doc.setFontType(type);
        this.doc.setLineHeightFactor(lineHeightFactor);

        let wrappedText;
        if (this.width) {
          // Si está definido un ancho fijo, hacerle *wrap* al texto si se sobresale.
          wrappedText = this.doc.splitTextToSize(text, this.width)
        } else {
          wrappedText = [text];
          // Si no hay ancho fijo, llevar el control del ancho del texto mas largo que se imprima en esta sección
          const currentTextMaxWidth = wrappedText.map(text => this.doc.getTextDimensions(text).w);
          if (currentTextMaxWidth > this.fluidWidth) this.fluidWidth = currentTextMaxWidth;
        }

        // Chequear alineación para definir la coordenadas X desde donde se empezará a escribir
        let x;
        switch (align) {
          case 'right':   x = this.x + this.width;     break;
          case 'center':  x = this.x + this.width / 2; break;
          default:        x = this.x;                  break;
        }

        // Calcular el alto de la linea
        const lineHeight = lineHeightFactor * this.doc.getTextDimensions(text).h;

        // Escribir texto
        this.doc.text(wrappedText, x, this.y, align);

        // Actualizar el fin actual de la coordenada Y
        this.endY = this.y;

        // Actualizar la coordenada Y para escribir desde una linea nueva
        this.y += lineHeight * wrappedText.length;
      });
    }
    getHeight(text, style=this.style) {
      const textList = typeof text === "string" ? [text] : text;
      const { size, type, lineHeightFactor } = style;
      this.doc.setFontSize(size);
      this.doc.setFontType(type);
      this.doc.setLineHeightFactor(lineHeightFactor);
  
      const totalQuantityLines = textList.reduce((lines, text) => {
        const quantityLines = this.width
          ? this.doc.splitTextToSize(text, this.width).length
          : 1;
        return lines + quantityLines;
      }, 0);
  
      const lineHeight = lineHeightFactor * this.doc.getTextDimensions("T").h;
      return (totalQuantityLines-1) * lineHeight;
    }
    /**
     * Dibuja el borde a toda la sección.
     * Se debe dibujar de último.
     * @param {*} borderRadiusX - radio de bordeado
     * @param {*} borderRadiusY - *Opcional*. radio de bordeado en Y, y el parámetro anterior afecta al eje X
     */
    drawBorder(borderRadiusX, borderRadiusY=borderRadiusX) {
      const width = this.width || this.fluidWidth;
      this.endX = this.startX + width + + this.paddingX*2;
      this.endY += this.paddingY;

      this.doc.roundedRect(
        this.startX,
        this.startY,
        (this.endX - this.startX),
        (this.endY - this.startY),
        borderRadiusX,
        borderRadiusY
      )
    }
  }