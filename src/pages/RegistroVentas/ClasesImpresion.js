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
    write(data) {
      const textList = typeof data === "string" ? [data] : data;
      textList.forEach(text => {
        if (text === null) return;
        const { size, type, lineHeightFactor, align } = this.style;
        this.doc.setFontSize(size);
        this.doc.setFontType(type);
        this.doc.setLineHeightFactor(lineHeightFactor);
        const lineHeight = lineHeightFactor * this.doc.getTextDimensions(text).h;
        const wrappedText = this.width
          ? this.doc.splitTextToSize(text, this.width)
          : [text];
        const startX = align === 'right' ? this.x + this.width : this.x
        this.doc.text(wrappedText, startX, this.y, align);
        this.y += lineHeight * wrappedText.length;
      });
    }
    getHeight(text) {
      const textList = typeof text === "string" ? [text] : text;
      const { size, type, lineHeightFactor } = this.style;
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