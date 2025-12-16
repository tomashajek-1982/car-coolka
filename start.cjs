const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 3000;

// Check if dist directory exists
if (!fs.existsSync(path.join(__dirname, 'dist'))) {
  console.error('ERROR: dist directory not found! Make sure build completed successfully.');
  process.exit(1);
}

console.log(`Starting server on port ${port}...`);
console.log(`Serving files from: ${path.join(__dirname, 'dist')}`);

const serve = exec(`npx serve -s dist -l ${port}`, {
  env: { ...process.env, PORT: port.toString() }
});

serve.stdout.on('data', (data) => {
  console.log(data.toString());
});

serve.stderr.on('data', (data) => {
  console.error(data.toString());
});

serve.on('error', (err) => {
  console.error('Failed to start serve:', err);
  process.exit(1);
});

serve.on('exit', (code) => {
  console.log(`Server exited with code ${code}`);
  process.exit(code || 0);
});

