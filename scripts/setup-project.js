const fs = require('fs');
const path = require('path');

const projectDir = process.argv[2];

if (!projectDir) {
  console.error('Usage: node setup-project.js <project-directory>');
  process.exit(1);
}

const osRoot = path.resolve(__dirname, '..');
const targetPath = path.resolve(process.cwd(), projectDir);

if (!fs.existsSync(targetPath)) {
  console.error(`Error: Project directory not found at ${targetPath}`);
  process.exit(1);
}

const templatesDir = path.join(osRoot, 'templates');

// Define templates to copy
const templatesToCopy = [
  { src: 'jest.config.template.ts', dest: 'jest.config.ts' },
  { src: 'tsconfig.template.json', dest: 'tsconfig.json' },
  { src: 'eslint.config.template.mjs', dest: 'eslint.config.mjs' }
];

console.log(`Setting up project at: ${targetPath}`);

// 1. Copy templates
templatesToCopy.forEach(template => {
  const srcPath = path.join(templatesDir, template.src);
  const destPath = path.join(targetPath, template.dest);
  
  if (fs.existsSync(srcPath)) {
    console.log(`Copying ${template.src} to ${template.dest}...`);
    fs.copyFileSync(srcPath, destPath);
  } else {
    console.warn(`Warning: Template ${template.src} not found in ${templatesDir}`);
  }
});

// 1.5 Setup CI/CD Pipeline
const githubDir = path.join(targetPath, '.github', 'workflows');
if (!fs.existsSync(githubDir)) {
  fs.mkdirSync(githubDir, { recursive: true });
}
const ciTemplateSrc = path.join(templatesDir, 'github-deploy.template.yml');
const ciTemplateDest = path.join(githubDir, 'deploy.yml');
if (fs.existsSync(ciTemplateSrc)) {
  console.log('Copying CI/CD pipeline template to .github/workflows/deploy.yml...');
  fs.copyFileSync(ciTemplateSrc, ciTemplateDest);
}

// 2. Update package.json
const packageJsonPath = path.join(targetPath, 'package.json');
if (fs.existsSync(packageJsonPath)) {
  console.log('Updating package.json with dev dependencies...');
  try {
    const pkgData = fs.readFileSync(packageJsonPath, 'utf8');
    const pkg = JSON.parse(pkgData);
    
    // Ensure devDependencies exists
    if (!pkg.devDependencies) {
      pkg.devDependencies = {};
    }
    
    // Add required dev dependencies for testing/linting based on our templates
    const requiredDevDeps = {
      "jest": "^29.0.0",
      "ts-jest": "^29.0.0",
      "@types/jest": "^29.0.0",
      "jest-environment-jsdom": "^29.0.0",
      "@testing-library/react": "^16.0.0",
      "@testing-library/jest-dom": "^6.0.0"
    };
    
    let updated = false;
    for (const [dep, version] of Object.entries(requiredDevDeps)) {
      if (!pkg.devDependencies[dep]) {
        pkg.devDependencies[dep] = version;
        updated = true;
      }
    }
    
    // Add test scripts
    if (!pkg.scripts) pkg.scripts = {};
    if (!pkg.scripts.test) {
      pkg.scripts.test = "jest";
      pkg.scripts["test:watch"] = "jest --watch";
      updated = true;
    }
    
    if (updated) {
      fs.writeFileSync(packageJsonPath, JSON.stringify(pkg, null, 2));
      console.log('package.json successfully updated. Remember to run `npm install`.');
    } else {
      console.log('package.json already contains required dependencies.');
    }
  } catch (err) {
    console.error('Error modifying package.json:', err);
  }
} else {
  console.warn(`Warning: package.json not found at ${packageJsonPath}. Skipping dependency injection.`);
}

console.log('\n✅ Setup script completed successfully.');
