# Development Guide - Smart Soil & Crop Nutrient Management System

A quick reference for developers working with this Next.js application.

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Visit `http://localhost:3000` to see the application.

## Project Architecture

### Directory Structure

```
app/                          # Next.js App Router
├── layout.tsx               # Root layout
├── page.tsx                 # Landing page (/)
├── globals.css              # Global styles & design tokens
└── dashboard/
    ├── layout.tsx           # Dashboard layout with sidebar
    ├── page.tsx             # Main dashboard
    ├── soil-data/page.tsx   # Soil metrics page
    ├── crop-analysis/page.tsx # Image upload & analysis
    └── recommendations/page.tsx # Nutrient recommendations

components/
├── dashboard/               # Dashboard-specific components
│   ├── sidebar.tsx         # Navigation sidebar
│   ├── metric-card.tsx     # Metric display cards
│   ├── soil-health-chart.tsx # Recharts visualization
│   └── status-badge.tsx    # Status indicators
├── landing/                # Landing page components
│   ├── header.tsx          # Landing header
│   └── footer.tsx          # Landing footer
└── ui/                     # shadcn/ui components (auto-generated)

lib/
└── utils.ts                # Utility functions (cn helper)

public/                      # Static assets
```

## Component Patterns

### Creating a New Dashboard Component

```typescript
'use client'  // Add if using client-side features

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SomeIcon } from 'lucide-react'

interface ComponentProps {
  // Define props
}

export function MyComponent({ ...props }: ComponentProps) {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-4">
        <SomeIcon className="w-5 h-5 text-primary" />
        <div>
          <h3 className="font-semibold">Title</h3>
          <p className="text-sm text-muted-foreground">Description</p>
        </div>
      </div>
    </Card>
  )
}
```

### Using Tailwind Classes

**Preferred approach** - Use the spacing scale:
```tsx
// Good
<div className="p-4 mb-2 gap-2">

// Avoid
<div className="p-[16px] mb-[8px] gap-[8px]">
```

**Layout patterns**:
```tsx
// Flexbox (most common)
<div className="flex items-center justify-between gap-4">

// Grid (2D layouts)
<div className="grid grid-cols-3 gap-4 md:grid-cols-2">

// Responsive
<div className="text-sm md:text-base lg:text-lg">
```

### Data Fetching (Ready for Backend Integration)

```typescript
// Current: Mock data in components
const mockData = [...]

// Ready for: SWR integration
import useSWR from 'swr'

export function Dashboard() {
  const { data, error, isLoading } = useSWR('/api/soil-metrics', fetcher)
  
  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error loading data</div>
  
  return <div>{/* render data */}</div>
}
```

## Styling System

### Design Tokens (in `app/globals.css`)

```css
/* Primary colors */
--primary: 120 40% 38%;           /* Green for agriculture */
--primary-foreground: 0 0% 100%;

/* Secondary colors */
--secondary: 42 93% 54%;          /* Gold highlights */
--secondary-foreground: 0 0% 15%;

/* Accent colors */
--accent: 25 85% 55%;             /* Earth orange */
--accent-foreground: 0 0% 100%;

/* Neutrals */
--background: 0 0% 100%;          /* White */
--foreground: 0 0% 15%;           /* Dark gray */
--muted: 0 0% 92%;
--muted-foreground: 0 0% 50%;

/* Feedback colors */
--destructive: 0 84.2% 60.2%;     /* Red for errors */
```

### Updating Colors

1. Edit color values in `app/globals.css`:
```css
:root {
  --primary: 120 40% 38%;  /* Change this */
}
```

2. Colors use HSL format: `hue saturation% lightness%`

3. Components automatically inherit via `text-primary`, `bg-primary`, etc.

## Adding New Pages

### 1. Create Route Directory
```
app/dashboard/new-feature/
├── layout.tsx (optional)
└── page.tsx
```

### 2. Create Page Component
```typescript
export default function NewFeature() {
  return (
    <div className="p-6">
      <h1>New Feature</h1>
    </div>
  )
}
```

### 3. Add Navigation Link
Update `components/dashboard/sidebar.tsx`:
```typescript
const navItems = [
  // ... existing items
  {
    name: 'New Feature',
    href: '/dashboard/new-feature',
    icon: IconName,
  },
]
```

## Working with Charts

### Current Setup (Recharts with Mock Data)

```typescript
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

export function SoilHealthChart() {
  const data = [
    { time: '00:00', moisture: 65, pH: 6.8 },
    { time: '04:00', moisture: 68, pH: 6.9 },
    // ... more data
  ]

  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={data}>
        <CartesianGrid stroke="hsl(var(--border))" />
        <XAxis />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="moisture" stroke="hsl(var(--primary))" />
      </LineChart>
    </ResponsiveContainer>
  )
}
```

## Forms & Validation (Ready for Integration)

The components support React Hook Form:

```typescript
import { useForm } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export function MyForm() {
  const { register, handleSubmit } = useForm()

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Input {...register('fieldName')} />
      <Button type="submit">Submit</Button>
    </form>
  )
}
```

## Icon Usage

Using Lucide React icons:

```typescript
import { Home, Droplets, Leaf, AlertTriangle } from 'lucide-react'

// In component
<Icon className="w-5 h-5 text-primary" />
```

**Icon sizing convention**:
- Inline text: `w-4 h-4`
- Card headers: `w-5 h-5` or `w-6 h-6`
- Large displays: `w-8 h-8` or `w-12 h-12`

## State Management

### Current State
- Client-side React hooks (`useState`)
- Mock data in components

### Ready for Integration
- **SWR**: Data fetching and caching
- **Context API**: Global state
- **React Query**: Advanced caching
- **Zustand**: Simple state store

## Environment Variables

Add to `Vars` in the v0 sidebar (or `.env.local` if developing locally):

```bash
# Example API endpoints (when backend ready)
NEXT_PUBLIC_API_URL=http://localhost:3001/api
API_SECRET_KEY=your_secret_key
```

**Note**: Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser.

## Common Tasks

### Add a New Status Badge Variant

1. Edit `components/dashboard/status-badge.tsx`
2. Add to the `statusConfig` object:
```typescript
const statusConfig = {
  good: { ... },
  moderate: { ... },
  poor: { ... },
  critical: {  // NEW
    bg: 'bg-red-50',
    border: 'border-red-200',
    text: 'text-red-700',
    badge: 'bg-red-100 text-red-800',
    message: 'Critical - Immediate Action Required'
  }
}
```

### Modify Metric Card Display

1. Edit `components/dashboard/metric-card.tsx`
2. Update the gauge thresholds or styling
3. Test in Dashboard page

### Add Table Sorting

1. Use the Table components from shadcn/ui
2. Add state for sort column and direction
3. Sort data array in component
4. Add click handlers to table headers

## Performance Tips

1. **Lazy load images**: Use Next.js Image component
   ```tsx
   import Image from 'next/image'
   <Image src="/image.jpg" alt="..." width={400} height={300} />
   ```

2. **Code splitting**: Each page auto-splits
   ```tsx
   // Automatic - each route is separate bundle
   ```

3. **Memoize components**: Use React.memo for expensive components
   ```tsx
   export const MyComponent = React.memo(function MyComponent() {})
   ```

4. **Avoid re-renders**: useCallback for event handlers
   ```tsx
   const handleClick = useCallback(() => { /* ... */ }, [])
   ```

## Testing (Ready for Implementation)

```bash
# Install testing library
npm install --save-dev @testing-library/react @testing-library/jest-dom

# Run tests
npm run test
```

Example test:
```typescript
import { render, screen } from '@testing-library/react'
import { MetricCard } from '@/components/dashboard/metric-card'

test('displays metric value', () => {
  render(<MetricCard label="Test" value={100} unit="%" />)
  expect(screen.getByText('100')).toBeInTheDocument()
})
```

## Deployment Checklist

- [ ] All environment variables set in Vercel
- [ ] Backend API endpoints configured
- [ ] Images optimized
- [ ] Performance tested (Lighthouse score > 90)
- [ ] Mobile responsive verified
- [ ] Accessibility checked
- [ ] Error handling tested
- [ ] Loading states verified

## Useful Links

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Lucide Icons](https://lucide.dev)
- [Recharts Documentation](https://recharts.org)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

## Getting Help

1. **Check component source** - Most components are self-documenting
2. **Review examples** - Look at similar components for patterns
3. **Read the README** - Main project overview and architecture
4. **Test in browser** - Use DevTools to inspect elements
5. **Check v0 console** - Use console.log for debugging

## Common Issues

### Image Not Loading
- Ensure path starts with `/`
- Check file exists in `public/` folder
- Use `Image` component for optimization

### Styling Not Applied
- Clear Tailwind cache: delete `.next` folder
- Ensure Tailwind config includes component files
- Check class names follow Tailwind syntax

### Build Fails
- Run `npm install` to ensure dependencies
- Check for TypeScript errors: `npm run type-check`
- Review error logs carefully

---

Happy developing! 🌱
