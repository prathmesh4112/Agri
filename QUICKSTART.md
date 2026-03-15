# Quick Start Guide

## 1️⃣ Installation (2 minutes)

```bash
# Option A: With shadcn CLI (Recommended)
npx shadcn-ui@latest init
npm install recharts
npm run dev

# Option B: Manual setup
npm install
npm install recharts
npm run dev
```

Visit `http://localhost:3000`

## 2️⃣ Folder Structure at a Glance

```
app/              ← Pages (routing)
├── page.tsx      ← Homepage
└── dashboard/    ← Dashboard routes

components/       ← Reusable components
├── dashboard/    ← Dashboard UI pieces
├── landing/      ← Landing page components
└── ui/           ← shadcn/ui library

lib/              ← Utilities
tailwind.config.ts ← Colors & theme
app/globals.css   ← Global styles
```

## 3️⃣ Key Files to Know

| File | Purpose |
|------|---------|
| `app/page.tsx` | Landing page |
| `app/dashboard/page.tsx` | Main dashboard |
| `app/globals.css` | Colors & design tokens |
| `components/dashboard/sidebar.tsx` | Navigation |
| `tailwind.config.ts` | Tailwind setup |

## 4️⃣ Common Commands

```bash
# Start development
npm run dev              # http://localhost:3000

# Build for production
npm run build

# Start production server
npm start

# Check types
npm run type-check

# Lint code
npm run lint
```

## 5️⃣ Pages Available

| URL | Component | Purpose |
|-----|-----------|---------|
| `/` | `app/page.tsx` | Landing page |
| `/dashboard` | `app/dashboard/page.tsx` | Main dashboard |
| `/dashboard/soil-data` | Soil metrics table |
| `/dashboard/crop-analysis` | Image upload |
| `/dashboard/recommendations` | Nutrient guide |

## 6️⃣ Modifying Colors

Edit `app/globals.css`:

```css
:root {
  --primary: 120 40% 38%;      /* Green */
  --secondary: 42 93% 54%;     /* Gold */
  --accent: 25 85% 55%;        /* Orange */
  /* ... more colors ... */
}
```

Then use in components:
```tsx
<div className="bg-primary text-primary-foreground">
```

## 7️⃣ Add a New Page

1. Create folder: `app/dashboard/new-page/`
2. Create file: `page.tsx`
3. Add component:
```tsx
export default function NewPage() {
  return <div>New Page Content</div>
}
```
4. Done! Accessible at `/dashboard/new-page`

## 8️⃣ Using Components

### Import UI Component
```tsx
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function Page() {
  return (
    <Card className="p-6">
      <h1>Hello</h1>
      <Button>Click me</Button>
      <Badge>New</Badge>
    </Card>
  )
}
```

### Import Icons
```tsx
import { Home, Droplets, Leaf } from 'lucide-react'

<Home className="w-5 h-5" />
```

### Use Tailwind Classes
```tsx
<div className="flex gap-4 p-6 bg-primary text-white rounded-lg">
  <div className="text-2xl font-bold">Title</div>
  <p className="text-sm text-gray-200">Subtitle</p>
</div>
```

## 9️⃣ Deploy to Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select repository
5. Click "Deploy"
6. Done! Your site is live

## 🔟 Troubleshooting

### "Port 3000 in use"
```bash
npm run dev -- -p 3001
```

### "Styles not working"
```bash
rm -rf .next
npm run dev
```

### "Module not found"
```bash
npm install
npm install recharts
```

### "Build fails"
```bash
npm run type-check
npm run lint
```

## 📚 Documentation

- **README.md** - Full project guide
- **INSTALLATION.md** - Setup instructions
- **DEVELOPMENT.md** - Development details
- **PROJECT_SUMMARY.md** - What's included

## 🎯 Next: Connect Backend

1. Create API endpoints
2. Replace mock data with API calls
3. Add loading/error states
4. Deploy with environment variables

## 💡 Pro Tips

✅ Use `className="bg-primary"` for colors  
✅ Import icons from `lucide-react`  
✅ Keep components in `components/`  
✅ Use TypeScript for type safety  
✅ Test mobile view with DevTools  
✅ Use `console.log` for debugging  

## 🆘 Quick Help

**Stuck?** Check these:
1. Review similar existing component
2. Look in `components/ui/` for inspiration
3. Check DEVELOPMENT.md for patterns
4. Read component source code
5. Use browser DevTools

---

**Ready to code?** Run `npm run dev` and start building! 🚀
