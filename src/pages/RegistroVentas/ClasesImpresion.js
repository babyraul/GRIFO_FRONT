export class Style {
    constructor(size, type, lineHeightFactor = 1.15, align='left') {
      this.size = size;
      this.type = type;
      this.lineHeightFactor = lineHeightFactor;
      this.align = align;
    }
  }
  
 export class Section {
    constructor(
      doc,
      x,
      y,
      style,
      width = null,
      height = null,
      margin_left = 0,
      margin_top = margin_left,
      margin_right = margin_left,
      margin_bottom = margin_top
    ) {
      this.doc = doc;
      this.x = x;
      this.y = y;
      this.startX = x;
      this.startY = y - this.doc.getTextDimensions("T").h;
      this.endX = x + width;
      this.endY = y + height;
      this.style = style;
      this.width = width;
      this.height = height;
      this.margin_left = margin_left;
      this.margin_top = margin_top;
      this.margin_right = margin_right;
      this.margin_bottom = margin_bottom;
    }
    /**
     * Escribe un texto o lista de textos dentro de la Sección.
     * Si es una lista de texto, cada texto se imprime en una linea nueva.
     * Si la Sección se construyó con un `width`, los textos que sobrepasan ese ancho
     * se imprimen el excedente en una linea nueva.
     * 
     * @param {String|Array<String>} data - texto o lista de textos que se van a escribir
     * @param {Style} style - *Opcional*. Usar este estilo en lugar del principal de la Sección
     */
    write(data, style=this.style) {
      const textList = typeof data === "string" ? [data] : data;
      textList.forEach(text => {
        if (text === null) return;
        const { size, type, lineHeightFactor, align } = style;
        this.doc.setFontSize(size);
        this.doc.setFontType(type);
        this.doc.setLineHeightFactor(lineHeightFactor);

        let wrappedText;
        if (this.width) {
          wrappedText = this.doc.splitTextToSize(text, this.width)
        } else {
          wrappedText = [text];
          const currentTextMaxWidth = wrappedText.map(text => this.doc.getTextDimensions(text).w);
          if (currentTextMaxWidth > this.fluidWidth) this.fluidWidth = currentTextMaxWidth;
        }

        let x;
        switch (align) {
          case 'right':   x = this.x + this.width;     break;
          case 'center':  x = this.x + this.width / 2; break;
          default:        x = this.x;                  break;
        }

        const lineHeight = lineHeightFactor * this.doc.getTextDimensions(text).h;
        this.doc.text(wrappedText, x, this.y, align);
        this.endY = this.y;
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
  }