# 🚀 How to Run JAZARI SOLUTION Portfolio

## Prerequisites

Make sure you have **Node.js** installed on your computer.
- Download from: https://nodejs.org/ (version 16 or higher recommended)
- Verify installation by running in terminal: `node --version`

## Step-by-Step Instructions

### Step 1: Open Terminal/Command Prompt

- **Windows**: Press `Win + R`, type `cmd` or `powershell`, press Enter
- **Mac/Linux**: Open Terminal app

### Step 2: Navigate to Project Folder

```bash
cd "C:\Users\Esha mohamed\Desktop\ESHA MOHAMED\animation portfolio"
```

Or if you're already in the folder, skip this step.

### Step 3: Install Dependencies

This will install all required packages (React, TypeScript, Tailwind, GSAP, Three.js, etc.)

```bash
npm install
```

**Wait for installation to complete** (this may take 2-5 minutes)

### Step 4: Start Development Server

```bash
npm run dev
```

### Step 5: Open in Browser

After running `npm run dev`, you should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

**Open your browser** and go to: **http://localhost:5173/**

The website will automatically reload when you make changes to the code!

---

## Other Useful Commands

### Build for Production
```bash
npm run build
```
Creates optimized production files in the `dist` folder.

### Preview Production Build
```bash
npm run preview
```
Preview the production build locally.

### Check for Errors
```bash
npm run lint
```
Runs ESLint to check for code issues.

---

## Troubleshooting

### ❌ Error: "npm is not recognized"
**Solution**: Install Node.js from https://nodejs.org/

### ❌ Error: "Cannot find module"
**Solution**: Run `npm install` again

### ❌ Port 5173 already in use
**Solution**: 
- Close other applications using that port, OR
- Vite will automatically use the next available port (5174, 5175, etc.)

### ❌ Installation takes too long
**Solution**: 
- Check your internet connection
- Try using `npm install --legacy-peer-deps` if there are dependency conflicts

---

## Project Structure

```
animation portfolio/
├── src/
│   ├── components/     # React components
│   ├── hooks/          # Custom React hooks
│   ├── utils/          # Utility functions
│   ├── App.tsx         # Main app component
│   └── main.tsx        # Entry point
├── index.html          # HTML template
├── package.json        # Dependencies
└── tailwind.config.js  # Tailwind CSS config
```

---

## Need Help?

If you encounter any issues:
1. Make sure Node.js is installed: `node --version`
2. Make sure npm is installed: `npm --version`
3. Delete `node_modules` folder and `package-lock.json`, then run `npm install` again
4. Check that you're in the correct project directory

---

**Enjoy your 3D animated portfolio! 🎉**

