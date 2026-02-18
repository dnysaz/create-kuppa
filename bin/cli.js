#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

/**
 * Kuppa.js Starter Initializer
 * Authentically built by Ketut Dana
 */

// Mengambil nama folder dari argumen terminal (default: my-kuppa-app)
const projectName = process.argv[2] || 'my-kuppa-app';
const projectPath = path.join(process.cwd(), projectName);

console.log(`\x1b[35m%s\x1b[0m`, `\n ⚡️ Initializing Kuppa.js project...`);
console.log(`\x1b[34m%s\x1b[0m`, `Creating directory: ${projectName}`);

// Cek jika folder sudah ada
if (fs.existsSync(projectPath)) {
    console.error(`\x1b[31m%s\x1b[0m`, `Error: Directory ${projectName} already exists.`);
    process.exit(1);
}

fs.mkdirSync(projectPath);

// Repo starter kuppa-app milik dnysaz
const STARTER_REPO = "https://github.com/dnysaz/kuppa-app.git";

try {
    console.log('\x1b[90m%s\x1b[0m', 'Fetching Kuppa starter files...');
    execSync(`git clone --depth 1 ${STARTER_REPO} "${projectPath}" --quiet`);

    // Bersihkan metadata git starter agar user bisa init git sendiri
    fs.rmSync(path.join(projectPath, '.git'), { recursive: true, force: true });

    process.chdir(projectPath);

    console.log('\x1b[90m%s\x1b[0m', 'Installing dependencies and syncing core engine...');
    
    /**
     * Pastikan di package.json starter repo dnysaz/kuppa-app 
     * script postinstall sudah menggunakan: "node kuppa run:install"
     */
    execSync('npm install', { stdio: 'inherit' });

    console.log(`\x1b[32m%s\x1b[0m`, `\n Done! Kuppa.js project is ready to go.`);
    console.log(`\x1b[36m%s\x1b[0m`, `   cd ${projectName}`);
    console.log(`\x1b[36m%s\x1b[0m`, `   npm run dev\n`);

} catch (error) {
    console.error('\x1b[31m%s\x1b[0m', ' Installation failed:', error.message);
}