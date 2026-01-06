# 🔧 Troubleshooting Guide

## Common Issues & Solutions

### ❌ Error: "border-border class does not exist"
**Fixed!** This was a CSS configuration issue that has been resolved.

### ❌ Port Already in Use
If you see: `Port 5173 is already in use`

**Solution:**
1. Close the terminal and stop any running processes
2. Or use a different port:
```bash
npm run dev -- --port 3000
```

### ❌ "Cannot find module" Errors
**Solution:**
```bash
# Delete node_modules and reinstall
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

### ❌ TypeScript Errors
**Solution:**
```bash
# Check for errors
npm run build

# If errors persist, check tsconfig.json is correct
```

### ❌ Browser Shows Blank Page
**Check:**
1. Open browser console (F12)
2. Look for errors in the Console tab
3. Check Network tab for failed requests
4. Make sure you're accessing: `http://localhost:5173/`

### ❌ 3D Animation Not Showing
**Possible causes:**
- Three.js not loading properly
- Check browser console for WebGL errors
- Try a different browser (Chrome/Firefox recommended)

### ❌ Styles Not Loading (Tailwind)
**Solution:**
1. Make sure `src/index.css` exists
2. Check `tailwind.config.js` is correct
3. Restart dev server: `Ctrl+C` then `npm run dev`

---

## Quick Fixes

### Restart Everything
```bash
# Stop server (Ctrl+C)
# Then:
Remove-Item -Recurse -Force node_modules
npm install
npm run dev
```

### Clear Browser Cache
- Press `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- Or open in Incognito/Private mode

### Check Node Version
```bash
node --version  # Should be 16 or higher
npm --version   # Should be 8 or higher
```

---

## Still Not Working?

1. **Check the terminal output** - Look for error messages
2. **Check browser console** - Press F12, look at Console tab
3. **Verify files exist:**
   - `src/main.tsx`
   - `src/App.tsx`
   - `src/index.css`
   - All components in `src/components/`

4. **Try building first:**
```bash
npm run build
```

If build succeeds but dev doesn't work, there might be a Vite configuration issue.

---

## Need More Help?

Share:
- The exact error message from terminal
- Browser console errors (F12)
- What happens when you visit http://localhost:5173/

