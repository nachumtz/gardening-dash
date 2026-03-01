# Gardening Dash — Technology Stack

## Runtime

| Item | Version |
|------|---------|
| Language | TypeScript `~5.9.3` |
| Runtime | Node.js (dev only) |
| Browser Target | Modern browsers (ES modules) |
| Package Manager | npm |

---

## Framework & Build

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | `^19.2.4` | UI framework |
| `react-dom` | `^19.2.4` | DOM rendering |
| `vite` | `^7.3.1` | Build tool & dev server |
| `@vitejs/plugin-react` | `^5.1.1` | React integration for Vite |
| `tailwindcss` | `^4.2.0` | CSS framework (v4 with `@theme`) |
| `@tailwindcss/vite` | `^4.2.0` | Tailwind Vite plugin |

---

## Production Dependencies

| Package | Version | Purpose | Status |
|---------|---------|---------|--------|
| `recharts` | `^3.7.0` | Chart library (Bar, Pie, Line) | ✅ בשימוש |
| `papaparse` | `^5.5.3` | CSV file parsing | ✅ בשימוש |
| `xlsx` | `^0.18.5` | Excel file parsing (XLSX/XLS) | ✅ בשימוש |
| `html2canvas` | `^1.4.1` | Screenshot for PDF export | ✅ בשימוש |
| `jspdf` | `^4.2.0` | PDF generation | ✅ בשימוש |
| `lucide-react` | `^0.575.0` | Icon library | ✅ בשימוש |
| `clsx` | `^2.1.1` | Class name merging | ✅ בשימוש |
| `tailwind-merge` | `^3.5.0` | Tailwind class deduplication | ✅ בשימוש |
| `class-variance-authority` | `^0.7.1` | Component variant styling | ⚠ מותקן, לא בשימוש |
| `react-router` | `^7.13.0` | Client-side routing | ⚠ מותקן, לא בשימוש |
| `date-fns` | `^4.1.0` | Date utilities | ⚠ מותקן, לא בשימוש |
| `@radix-ui/react-accordion` | `^1.2.12` | Headless accordion | ⚠ מותקן, לא בשימוש |
| `@radix-ui/react-checkbox` | `^1.3.3` | Headless checkbox | ⚠ מותקן, לא בשימוש |
| `@radix-ui/react-collapsible` | `^1.1.12` | Headless collapsible | ⚠ מותקן, לא בשימוש |
| `@radix-ui/react-popover` | `^1.1.15` | Headless popover | ⚠ מותקן, לא בשימוש |
| `@radix-ui/react-select` | `^1.1.15` | Headless select | ⚠ מותקן, לא בשימוש |

---

## Dev Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `typescript` | `~5.9.3` | Type checking |
| `eslint` | `^9.39.1` | Linting |
| `@eslint/js` | `^9.39.1` | ESLint config |
| `eslint-plugin-react-hooks` | `^7.0.1` | React hooks lint rules |
| `eslint-plugin-react-refresh` | `^0.4.24` | React Refresh lint rules |
| `typescript-eslint` | `^8.48.0` | TypeScript lint rules |
| `globals` | `^16.5.0` | Global variables for ESLint |
| `@types/node` | `^24.10.1` | Node.js type defs |
| `@types/react` | `^19.2.7` | React type defs |
| `@types/react-dom` | `^19.2.3` | ReactDOM type defs |
| `@types/papaparse` | `^5.5.2` | PapaParse type defs |

---

## Infrastructure

| Item | Details |
|------|---------|
| Hosting | לא הוגדר (dev only) |
| CI/CD | לא הוגדר |
| .env files | אין — אין סודות או הגדרות סביבה |
| Docker | אין |

---

## Scripts

```json
{
  "dev": "vite",
  "build": "tsc -b && vite build",
  "lint": "eslint .",
  "preview": "vite preview"
}
```

---

## ⚠ חבילות לא בשימוש (ניתן להסיר)

ניתן להריץ `npm uninstall` על החבילות הבאות כדי לנקות את הפרויקט:

```bash
npm uninstall react-router date-fns class-variance-authority @radix-ui/react-accordion @radix-ui/react-checkbox @radix-ui/react-collapsible @radix-ui/react-popover @radix-ui/react-select
```
