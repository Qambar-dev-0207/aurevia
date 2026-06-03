const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'next_temp');
const destDir = path.join(__dirname, '..');

if (!fs.existsSync(srcDir)) {
  console.error(`Source directory does not exist: ${srcDir}`);
  process.exit(1);
}

function moveFolderRecursive(src, dest) {
  try {
    fs.renameSync(src, dest);
    console.log(`Moved ${path.basename(src)} successfully`);
  } catch (e) {
    if (e.code === 'EPERM' || e.code === 'ENOTEMPTY' || e.code === 'EACCES') {
      console.log(`Rename failed for ${path.basename(src)}, trying copy & delete...`);
      // Create destination directory
      if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest, { recursive: true });
      }
      const items = fs.readdirSync(src);
      for (const item of items) {
        const sPath = path.join(src, item);
        const dPath = path.join(dest, item);
        const stat = fs.statSync(sPath);
        if (stat.isDirectory()) {
          moveFolderRecursive(sPath, dPath);
        } else {
          try {
            fs.copyFileSync(sPath, dPath);
            fs.unlinkSync(sPath);
          } catch (err) {
            console.error(`Failed to move file ${item}: ${err.message}`);
          }
        }
      }
      try {
        fs.rmdirSync(src);
      } catch (err) {
        // ignore if not empty
      }
    } else {
      console.error(`Rename failed: ${e.message}`);
    }
  }
}

try {
  const items = fs.readdirSync(srcDir);
  for (const item of items) {
    // Skip .next folder as it is build cache and can be regenerated, and causes EPERM errors
    if (item === '.next') {
      console.log('Skipping .next build cache');
      continue;
    }
    const srcPath = path.join(srcDir, item);
    const destPath = path.join(destDir, item);
    
    const stat = fs.statSync(srcPath);
    if (stat.isDirectory()) {
      moveFolderRecursive(srcPath, destPath);
    } else {
      try {
        fs.renameSync(srcPath, destPath);
        console.log(`Moved file ${item}`);
      } catch (e) {
        fs.copyFileSync(srcPath, destPath);
        fs.unlinkSync(srcPath);
        console.log(`Copied file ${item}`);
      }
    }
  }
  
  // Clean up next_temp directory
  try {
    fs.rmSync(srcDir, { recursive: true, force: true });
    console.log('Removed next_temp folder');
  } catch (err) {
    console.log('Could not completely remove next_temp:', err.message);
  }
} catch (e) {
  console.error(`Error: ${e.message}`);
}
