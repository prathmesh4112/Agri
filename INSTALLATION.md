# Installation Guide

## Option 1: Using shadcn CLI (Recommended)

The easiest way to install and run this project.

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Steps

1. **Download the project**
   - Click "Download ZIP" in v0
   - Extract to your desired location
   - Open terminal in the extracted folder

2. **Run shadcn initialization**
   ```bash
   npx shadcn-ui@latest init
   ```
   
   When prompted, select:
   - TypeScript: `Yes`
   - Tailwind CSS: `Yes`
   - CSS Variables: `Yes`
   - Shadcn components: `Yes (default)`
   - ESLint: `Yes (default)`

3. **Install additional dependencies**
   ```bash
   npm install recharts
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   - Navigate to `http://localhost:3000`
   - You should see the landing page

## Option 2: Create New Next.js Project + Copy Files

If you prefer to start with a fresh Next.js installation:

### Steps

1. **Create a new Next.js project**
   ```bash
   npx create-next-app@latest smart-agriculture
   ```
   
   When prompted:
   - TypeScript: `Yes`
   - Tailwind CSS: `Yes`
   - App Router: `Yes`
   - Source dir: `No`
   - Import alias: `Yes` (@/*)

2. **Navigate to project**
   ```bash
   cd smart-agriculture
   ```

3. **Install shadcn/ui**
   ```bash
   npx shadcn-ui@latest init
   ```

4. **Copy files from downloaded project**
   - Copy `app/` folder contents
   - Copy `components/` folder contents
   - Replace `globals.css`
   - Ensure `tailwind.config.ts` has design tokens

5. **Install dependencies**
   ```bash
   npm install recharts
   ```

6. **Start development server**
   ```bash
   npm run dev
   ```

## Option 3: Clone from GitHub (When Available)

```bash
git clone [repository-url]
cd smart-agriculture
npm install
npm run dev
```

## Verifying Installation

After installation, verify everything is working:

1. **Check development server**
   - URL shows `http://localhost:3000`
   - No error messages in terminal
   - Page loads without errors

2. **Test pages**
   - Landing page: `http://localhost:3000` ✓
   - Dashboard: `http://localhost:3000/dashboard` ✓
   - Crop Analysis: `http://localhost:3000/dashboard/crop-analysis` ✓
   - Recommendations: `http://localhost:3000/dashboard/recommendations` ✓
   - Soil Data: `http://localhost:3000/dashboard/soil-data` ✓

3. **Test interactivity**
   - Click navigation links (sidebar)
   - Upload an image (crop analysis page)
   - Select crop type (recommendations page)
   - Interact with charts (dashboard)

## Troubleshooting

### Issue: "Module not found" errors

**Solution**: Install missing dependencies
```bash
npm install
npm install recharts
```

### Issue: Tailwind styles not appearing

**Solution**: Clear cache and rebuild
```bash
rm -rf .next
npm run dev
```

### Issue: TypeScript errors

**Solution**: Check TypeScript configuration
```bash
npm run type-check
```

### Issue: Port 3000 already in use

**Solution**: Use different port
```bash
npm run dev -- -p 3001
```

### Issue: Build fails

**Solution**: Verify all files are in place
```bash
# Check app structure
ls -la app/
ls -la components/

# Check for errors
npm run lint
npm run type-check
```

## Next Steps

1. **Review the structure**
   ```bash
   cat README.md          # Overview
   cat DEVELOPMENT.md     # Development guide
   ```

2. **Start development**
   - Edit components in `components/`
   - Modify pages in `app/`
   - Update styles in `app/globals.css`

3. **Connect backend**
   - Add API endpoints
   - Replace mock data with real API calls
   - Implement authentication

4. **Deploy to Vercel**
   - Push to GitHub
   - Connect to Vercel
   - Deploy in one click

## System Requirements

| Requirement | Minimum | Recommended |
|-------------|---------|-------------|
| Node.js | 18.x | 20.x LTS |
| npm | 9.x | 10.x |
| RAM | 2 GB | 4 GB+ |
| Disk Space | 500 MB | 1 GB+ |

## Development Tools Setup (Optional)

### Visual Studio Code Extensions
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- Prettier - Code formatter
- ESLint

### Recommended Settings (`.vscode/settings.json`)
```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "editor.rulers": [80, 120]
}
```

## Production Build

When ready for production:

```bash
# Build the project
npm run build

# Check for any errors
npm run lint
npm run type-check

# Start production server locally
npm start
```

## Environment Variables

Create `.env.local` for development (never commit this):

```bash
# API Configuration (when backend ready)
NEXT_PUBLIC_API_URL=http://localhost:3001/api
API_SECRET_KEY=your_secret_key_here

# Optional: For future features
NEXT_PUBLIC_APP_NAME=Smart Agriculture
NEXT_PUBLIC_VERSION=1.0.0
```

## Performance Tips

1. **For faster development**
   - Use SSD for project folder
   - Close unnecessary browser tabs
   - Use faster DNS (8.8.8.8)

2. **For smaller bundle**
   ```bash
   npm run build --analyze
   ```

3. **For faster builds**
   - Upgrade to latest Node.js
   - Clear node_modules and reinstall: `rm -rf node_modules && npm install`

## Getting Help

- **Documentation**: Read `README.md` and `DEVELOPMENT.md`
- **Component Library**: Check `components/ui/` for shadcn components
- **Examples**: Look at existing pages for patterns
- **Issues**: Check Next.js and shadcn/ui documentation
- **Support**: Open issue on GitHub (when available)

## What's Included

✅ Complete frontend code  
✅ All pages and components  
✅ Design system with Tailwind  
✅ Mock data for development  
✅ shadcn/ui component library  
✅ Recharts visualizations  
✅ Responsive design  
✅ TypeScript types  
✅ Ready for backend integration  

## Next: Backend Integration

Once frontend is running, you can connect to a backend:

1. **API Endpoints to implement**
   - GET `/api/soil-metrics` - Current soil data
   - GET `/api/soil-history` - Historical data
   - POST `/api/crop-analysis` - Image analysis
   - GET `/api/recommendations` - Crop recommendations

2. **Update data fetching**
   - Replace mock data with SWR
   - Add loading and error states
   - Implement error boundaries

3. **Add authentication**
   - Login/signup pages
   - Protected routes
   - Session management

---

**Ready to start?** Run `npm run dev` and begin building! 🚀

For detailed development help, see `DEVELOPMENT.md`.
