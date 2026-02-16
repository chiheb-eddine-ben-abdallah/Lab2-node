# Lab 2 — Node.js Modules + npm

## Objective
The goal of this lab is to understand how to split a Node.js project into multiple files (modules) and how to use npm packages like `dotenv` to load environment variables.

## What I used
- Node.js (version: [your node -v])
- npm (version: [your npm -v])
- VS Code
## Quick explanation (in my words)
- **utils/**: contains small reusable functions (ex: validation, helpers).
- **config/**: contains configuration like constants and environment loading.
- **.env**: contains variables like APP_NAME / PORT etc.
- **Lab2_UsingModules.js**: the main file that imports the utils/config and tests them.
- **dotenv**: reads `.env` and puts values into `process.env`.

## Installation
Inside the `LAB2` folder, I ran:
```bash
npm install

---

## Project Structure
LAB2/
├─ config/
│ ├─ constants.js
│ └─ environment.js
├─ node_modules/
│ └─ dotenv/
├─ utils/
│ ├─ helpers.js
│ ├─ logger.js
│ ├─ validators.js
│ └─ validators.mjs
├─ .env
├─ Lab2_Modern.mjs
├─ Lab2_UsingModules.js
├─ package-lock.json
├─ package.json
└─ README.md

# How to run it 
node Lab2_UsingModules.js
