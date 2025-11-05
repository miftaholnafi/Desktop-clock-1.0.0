const path = require('path');
const fs = require('fs');
const pngToIco = require('png-to-ico');

async function generate() {
  try {
    const projectRoot = path.resolve(__dirname, '..');
    const src = path.join(projectRoot, 'build', 'icon.png');
    const dest = path.join(projectRoot, 'build', 'icon.ico');

    if (!fs.existsSync(src)) {
      console.error('Source icon not found:', src);
      process.exit(1);
    }

    const buf = await pngToIco(src);
    fs.writeFileSync(dest, buf);
    console.log('Generated ICO at', dest);
  } catch (err) {
    console.error('Failed to generate icon.ico:', err);
    process.exit(1);
  }
}

generate();
