# Gardening Dash 🌿 — Architecture

> דאשבורד מכירות אינטראקטיבי בצד-הלקוח, בנוי ב-React + TypeScript.
> המשתמש מעלה קובץ CSV/Excel, הנתונים מעובדים בדפדפן, ומוצגים כ-KPIs, גרפים וטבלה.

## Overview

**סוג האפליקציה:** Single-Page Application (SPA) — Client-Side Only
**שפת ממשק:** עברית (RTL)
**נקודת כניסה:** `src/main.tsx` → `<App />`

האפליקציה פועלת כולה בצד הלקוח — **אין שרת**, **אין מסד נתונים**, **אין API חיצוני**.
הנתונים נטענים ישירות מקובץ שהמשתמש מעלה דרך הדפדפן.

---

## Component Tree

```
App
├── [מצב: אין נתונים] → FileUploader
│
└── [מצב: יש נתונים] → Layout
    ├── Sidebar (fixed, right)
    │   ├── FilterPanel
    │   │   ├── DateRangePicker
    │   │   ├── MultiSelect (קטגוריה)
    │   │   ├── MultiSelect (סוכן)
    │   │   └── MultiSelect (אמצעי תשלום)
    │   ├── Button (ייצוא PDF)
    │   └── Button (שנה קובץ)
    │
    └── Main Content
        ├── KPICards (4 כרטיסים)
        ├── ChartsGrid (2x2 גריד)
        │   ├── SalesByAgentChart    (BarChart)
        │   ├── SalesByCategoryChart (PieChart - Donut)
        │   ├── SalesTrendChart      (LineChart)
        │   └── PaymentMethodChart   (PieChart)
        └── DataPreview (טבלה מתקפלת, עד 100 שורות)
```

---

## Data Flow

```mermaid
flowchart TD
    A["📂 קובץ CSV / XLSX"] -->|FileUploader| B["loadFile()"]
    B -->|PapaParse / xlsx| C["Record<string,string>[]"]
    C -->|processData()| D["SalesRow[]"]
    D -->|App state: rawData| E["useFilters()"]
    E -->|filteredData| F["useKPIs()"]
    E -->|filteredData| G["ChartsGrid"]
    E -->|filteredData| H["DataPreview"]
    F -->|KPIs| I["KPICards"]

    D -->|rawData| J["FilterPanel — available options"]
    J -->|filterState| E

    style A fill:#E8F5E9
    style D fill:#C8E6C9
    style I fill:#A5D6A7
```

### שלבי זרימת הנתונים

| שלב | קובץ | תיאור |
|------|------|--------|
| 1. טעינה | `lib/dataLoader.ts` | קריאת CSV (PapaParse) או XLSX (xlsx library). החזרת `Record<string,string>[]` |
| 2. עיבוד | `lib/dataProcessor.ts` | ולידציה של עמודות, ניקוי סכומים (הסרת ₪/$), המרת תאריכים, סינון שורות לא תקינות |
| 3. סכמה | `lib/schema.ts` | מיפוי שמות עמודות (COLUMNS constant) |
| 4. סינון | `hooks/useFilters.ts` | סינון לפי 4 מימדים: תאריך, קטגוריה, סוכן, אמצעי תשלום |
| 5. חישוב | `hooks/useKPIs.ts` | חישוב KPIs: הכנסות, עסקאות, ממוצע, סוכן מוביל |
| 6. הצגה | `components/dashboard/*` | 4 גרפים + 4 KPI כרטיסים + טבלת נתונים |

---

## Directory Structure

```
src/
├── main.tsx                          # Entry point
├── App.tsx                           # Root component + state management
├── App.css                           # ⚠ שאריות מתבנית Vite (לא בשימוש)
├── index.css                         # Design system: CSS variables + Tailwind + Heebo font
│
├── types/
│   └── index.ts                      # SalesRow, FilterState, KPIs interfaces
│
├── lib/
│   ├── schema.ts                     # COLUMNS mapping constant
│   ├── dataLoader.ts                 # CSV/XLSX file parser
│   ├── dataProcessor.ts              # Data validation & cleaning
│   └── utils.ts                      # cn() — Tailwind class merger
│
├── hooks/
│   ├── useFilters.ts                 # Filter state + memoized filtering
│   └── useKPIs.ts                    # KPI computation hook
│
├── components/
│   ├── ui/
│   │   └── index.tsx                 # Card, Button, Badge, Table components
│   ├── layout/
│   │   └── Sidebar.tsx               # Sidebar container
│   ├── upload/
│   │   └── FileUploader.tsx          # Drag & Drop file upload
│   ├── filters/
│   │   ├── FilterPanel.tsx           # All filters combined
│   │   ├── MultiSelect.tsx           # Custom multi-select dropdown
│   │   └── DateRangePicker.tsx       # Date range inputs
│   └── dashboard/
│       ├── KPICards.tsx              # 4 KPI summary cards
│       ├── ChartsGrid.tsx           # Charts layout container
│       ├── SalesByAgentChart.tsx     # Bar chart
│       ├── SalesByCategoryChart.tsx  # Donut chart
│       ├── SalesTrendChart.tsx       # Line chart (time series)
│       ├── PaymentMethodChart.tsx    # Pie chart
│       └── DataPreview.tsx          # Collapsible data table
│
└── assets/
    └── react.svg                     # Default Vite asset (unused)
```

---

## TypeScript Interfaces

```typescript
// types/index.ts

interface SalesRow {
    Date: Date;
    Category: string;
    Product: string;
    'Sales Agent': string;
    'Payment Method': string;
    'Total Amount': number;
    Quantity: number;
}

interface FilterState {
    dateRange: [Date | undefined, Date | undefined];
    categories: string[];
    agents: string[];
    paymentMethods: string[];
}

interface KPIs {
    totalRevenue: number;
    totalTransactions: number;
    avgTransaction: number;
    topAgent: string;
    topAgentRevenue: number;
}
```

---

## Design System

| Property | Value |
|----------|-------|
| Font | Heebo (Google Fonts) |
| Direction | RTL |
| Primary | `#2E7D32` (green) |
| Primary Light | `#4CAF50` |
| Background | `#F5F5F5` |
| Card BG | `#FFFFFF` |
| Border | `#C8E6C9` |
| Chart Colors | `#2E7D32`, `#4CAF50`, `#81C784`, `#A5D6A7`, `#1B5E20`, `#388E3C` |

CSS Variables defined in `index.css` via Tailwind v4 `@theme` directive.

---

## Integration Points

| Type | Details |
|------|---------|
| External APIs | **אין** — הכל client-side |
| Database | **אין** — נתונים מקובץ בלבד |
| Auth | **אין** — אין צורך בהתחברות |
| CDN | Google Fonts (Heebo) |
| Export | PDF via `html2canvas` + `jsPDF` |

---

## Technical Debt & Notes

| סוג | פירוט |
|------|--------|
| 🧹 קובץ שאריות | `App.css` — קובץ CSS מתבנית Vite המקורית. לא בשימוש כלל. ניתן למחוק. |
| 🧹 asset לא בשימוש | `assets/react.svg` — תמונת ברירת מחדל של Vite. ניתן למחוק. |
| ⚠ `README.md` | מכיל טקסט ברירת מחדל של Vite — לא מתאר את הפרויקט בפועל. |
| ⚠ `any` types | בקבצי הגרפים יש שימוש ב-`any` ב-tooltip formatters. |
| ⚠ `react-router` | מותקן כ-dependency אבל **לא בשימוש** בקוד. |
| ⚠ Radix UI | 5 חבילות Radix מותקנות (`accordion`, `checkbox`, `collapsible`, `popover`, `select`) אבל **לא בשימוש** בקוד. |
| ⚠ `date-fns` | מותקן אבל לא בשימוש. |
| ⚠ PDF Export | ייצוא ה-PDF מבוסס על צילום מסך (`html2canvas`) — לא אידיאלי לתוכן ארוך או מרובה דפים. |
| 💡 אין בדיקות | אין תיקיית `tests` ואין קבצי בדיקה. |
| 💡 מצב | כל ה-state מנוהל ב-`App.tsx` ללא state management library. מתאים לגודל הנוכחי. |
