const path = require('path');
const { app } = require('electron');

// Get the correct path for both development and production
function getIconPath() {
  if (app.isPackaged) {
    // In production, resources are in the resources directory
    return path.join(process.resourcesPath, 'icon.png');
  } else {
    // In development, use the build directory
    return path.join(__dirname, 'build', 'icon.png');
  }
}

// Export the function to get the icon path
module.exports = {
  getIconPath
};
