const fs = require('fs');
const path = require('path');

class FileHelper {
  static ensureDirectoryExists(dirPath) {
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
      console.log('Created directory:', dirPath);
    }
  }

  static writeToFile(filePath, content) {
    const dir = path.dirname(filePath);
    this.ensureDirectoryExists(dir);
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('File written successfully:', filePath);
  }

  static readFromFile(filePath) {
    if (fs.existsSync(filePath)) {
      return fs.readFileSync(filePath, 'utf8');
    }
    throw new Error(`File not found: ${filePath}`);
  }

  static appendToFile(filePath, content) {
    const dir = path.dirname(filePath);
    this.ensureDirectoryExists(dir);
    
    fs.appendFileSync(filePath, content, 'utf8');
    console.log('Content appended to file:', filePath);
  }

  static deleteFile(filePath) {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      console.log('File deleted:', filePath);
      return true;
    }
    return false;
  }

  static fileExists(filePath) {
    return fs.existsSync(filePath);
  }
}

module.exports = FileHelper;
