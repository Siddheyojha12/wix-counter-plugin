#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🎯 Wix Counter Plugin Installation');
console.log('==================================\n');

// Check if package.json exists
if (!fs.existsSync('package.json')) {
  console.error('❌ Error: package.json not found. Please run this script from the plugin directory.');
  process.exit(1);
}

// Check Node.js version
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);

if (majorVersion < 14) {
  console.error(`❌ Error: Node.js version ${nodeVersion} is not supported. Please use Node.js 14 or higher.`);
  process.exit(1);
}

console.log(`✅ Node.js version: ${nodeVersion}`);

// Install dependencies
console.log('\n📦 Installing dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencies installed successfully');
} catch (error) {
  console.error('❌ Error installing dependencies:', error.message);
  process.exit(1);
}

// Create dist directory if it doesn't exist
const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
  console.log('✅ Created dist directory');
}

// Build the plugin
console.log('\n🔨 Building plugin...');
try {
  execSync('npm run build', { stdio: 'inherit' });
  console.log('✅ Plugin built successfully');
} catch (error) {
  console.error('❌ Error building plugin:', error.message);
  process.exit(1);
}

// Check if build was successful
const widgetFile = path.join(distDir, 'widget.js');
if (!fs.existsSync(widgetFile)) {
  console.error('❌ Error: widget.js not found in dist directory');
  process.exit(1);
}

// Get file size
const stats = fs.statSync(widgetFile);
const fileSizeInKB = Math.round(stats.size / 1024);

console.log(`✅ Widget file created: ${widgetFile} (${fileSizeInKB} KB)`);

// Create deployment instructions
const deploymentInstructions = `
🚀 Deployment Instructions
=========================

1. Go to your Wix Developer Dashboard:
   https://dev.wix.com/

2. Create a new app or use an existing one

3. Upload the widget file:
   - Navigate to your app's dashboard
   - Go to "Widgets" section
   - Click "Add Widget"
   - Upload the file: ${widgetFile}

4. Configure widget settings:
   - Set widget name: "Counter Widget"
   - Set widget ID: "counter-widget"
   - Set category: "Content"

5. Test your widget:
   - Use the Wix Editor to add the widget to a page
   - Configure the properties in the property panel
   - Preview and test the functionality

6. Publish your app:
   - Submit for review if required
   - Publish to your Wix site

📚 Documentation: README.md
🔧 Development: npm run dev
🏗️ Build: npm run build

For support, check the README.md file or create an issue in the repository.
`;

console.log('\n' + deploymentInstructions);

// Create a simple test file
const testFile = path.join(__dirname, 'test.html');
const testContent = `<!DOCTYPE html>
<html>
<head>
    <title>Counter Plugin Test</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 20px; }
        .test-container { margin: 20px 0; padding: 20px; border: 1px solid #ccc; }
    </style>
</head>
<body>
    <h1>Counter Plugin Test</h1>
    
    <div class="test-container">
        <h3>Basic Counter</h3>
        <div id="counter1"></div>
    </div>
    
    <div class="test-container">
        <h3>Custom Counter</h3>
        <div id="counter2"></div>
    </div>
    
    <script src="dist/widget.js"></script>
    <script>
        // Test basic counter
        const counter1 = new Counter({
            targetNumber: 1000,
            duration: 2000
        });
        counter1.render(document.getElementById('counter1'));
        
        // Test custom counter
        const counter2 = new Counter({
            targetNumber: 5000,
            duration: 3000,
            prefix: '$',
            suffix: '+',
            textColor: '#27ae60',
            fontSize: '36px'
        });
        counter2.render(document.getElementById('counter2'));
    </script>
</body>
</html>`;

fs.writeFileSync(testFile, testContent);
console.log(`✅ Test file created: ${testFile}`);

console.log('\n🎉 Installation completed successfully!');
console.log('\nNext steps:');
console.log('1. Open test.html in your browser to test the plugin');
console.log('2. Follow the deployment instructions above');
console.log('3. Check README.md for detailed documentation');

// Optional: Open test file in browser
const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('\nWould you like to open the test file in your browser? (y/n): ', (answer) => {
  if (answer.toLowerCase() === 'y' || answer.toLowerCase() === 'yes') {
    try {
      const platform = process.platform;
      let command;
      
      if (platform === 'darwin') {
        command = 'open';
      } else if (platform === 'win32') {
        command = 'start';
      } else {
        command = 'xdg-open';
      }
      
      execSync(`${command} ${testFile}`);
      console.log('✅ Test file opened in browser');
    } catch (error) {
      console.log('⚠️ Could not open browser automatically. Please open test.html manually.');
    }
  }
  
  rl.close();
});
