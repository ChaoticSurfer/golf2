const fs = require("fs");
const mammoth = require("mammoth");
const path = require("path");

(async () => {
  const docxPath = path.join(__dirname, "../public/images/SKI and GULF Tour in Georgia 2026_8_days.docx");
  const buffer = fs.readFileSync(docxPath);
  
  let imageIndex = 0;
  
  const { value: html, messages } = await mammoth.convertToHtml({
    buffer,
  }, {
    convertImage: mammoth.images.inline(async (element) => {
      const imageBuffer = await element.read();
      const extension = element.contentType.split('/')[1] || 'png';
      const fileName = `ski-golf-tour-${imageIndex}.${extension}`;
      const imagePath = path.join(__dirname, `../public/images/${fileName}`);
      
      fs.writeFileSync(imagePath, imageBuffer);
      console.log(`Saved image: ${fileName}`);
      
      imageIndex++;
      return { src: `/images/${fileName}` };
    })
  });
  
  const outputPath = path.join(__dirname, "../public/ski-golf-tour-content.html");
  fs.writeFileSync(outputPath, html);
  
  console.log("\n✅ Done! Check public/ski-golf-tour-content.html");
  console.log(`📸 Extracted ${imageIndex} images to public/images/`);
  
  if (messages.length > 0) {
    console.log("\n⚠️  Messages:");
    messages.forEach(m => console.log(`  - ${m.message}`));
  }
})();
