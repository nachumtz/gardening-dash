# Gardening Dash — Firebase Migration Spec

> המרת הדאשבורד מאפליקציה מבוססת קבצים לאפליקציה מחוברת ל-Firebase Cloud

---

## 🎯 מטרה

להמיר את **Gardening Dash** מאפליקציה שמבוססת על העלאת קובץ CSV/Excel חד-פעמית, לאפליקציה שמחוברת ל-**Cloud Firestore** ומאפשרת:
- צפייה בנתונים חיים מהענן
- הוספה ועריכת נתונים דרך הממשק
- ייבוא נתונים מקבצים ישירות ל-Firebase
- עדכון אוטומטי בזמן אמת

---

## 📋 דרישות

### פונקציונליות

| # | דרישה | עדיפות |
|---|--------|--------|
| 1 | חיבור ל-Firestore וטעינת נתונים חיים | חובה |
| 2 | עדכון אוטומטי (real-time) כשנתון משתנה | חובה |
| 3 | הוספת שורת מכירה חדשה דרך הממשק | חובה |
| 4 | ייבוא נתונים מקובץ CSV/Excel ל-Firestore | חובה |
| 5 | עריכת שורה קיימת | חובה |
| 6 | מחיקת שורה | חובה |
| 7 | שמירת הסינונים והפילטרים כפי שהם | חובה |
| 8 | ייצוא PDF — ללא שינוי | חובה |
| 9 | אימות משתמשים (Login) | עתידי (לא בפאזה זו) |
| 10 | הרשאות משתמשים | עתידי |

### לא-פונקציונלי

- **אין צורך ב-Login** בשלב זה — גישה חופשית
- **משתמש יחיד** כרגע, עם תשתית שתתמוך בריבוי משתמשים בהמשך
- **Firestore Security Rules** — פתוח לקריאה/כתיבה בשלב זה, עם הערה להחמרה בהמשך

---

## ☁️ בחירת טכנולוגיה: Firestore

### למה Firestore ולא Realtime Database?

| קריטריון | Firestore ✅ | Realtime DB |
|-----------|-------------|-------------|
| שאילתות מורכבות (סינון לפי קטגוריה, סוכן, תאריך) | ✅ תמיכה מלאה | ⚠ מוגבל |
| מבנה נתונים | Documents & Collections — מסודר | JSON tree — פחות מובנה |
| סקיילביליות | ✅ אוטומטית | ⚠ מוגבל |
| Real-time listeners | ✅ `onSnapshot` | ✅ `onValue` |
| Security Rules | ✅ per-document | ⚠ path-based |
| עלות (Spark plan — חינם) | ✅ 50K reads/day | ✅ 100 connections |

**המלצה:** Firestore — מתאים יותר לדאשבורד עם סינונים מרובים וצמיחה עתידית.

---

## 📊 מבנה הנתונים ב-Firestore

### Collection: `sales`

כל document מייצג שורת מכירה אחת:

```
sales/{auto-generated-id}
├── date: Timestamp
├── category: string
├── product: string
├── salesAgent: string
├── paymentMethod: string
├── totalAmount: number
├── quantity: number
├── createdAt: Timestamp
└── updatedAt: Timestamp
```

> **הערה:** שדות `createdAt` ו-`updatedAt` הם מטאדאטה שנוסיף לצורך מעקב.

> **⏳ ממתין:** דוגמית נתונים מהמשתמש — לאימות סופי של ה-schema.

---

## 🔄 Data Flow — לפני ואחרי

### לפני (מצב נוכחי)
```
קובץ CSV/XLSX → loadFile() → processData() → useState → Display
```

### אחרי (Firebase)
```
Firestore Collection ←→ onSnapshot listener → useState → Display
         ↑
    ייבוא קובץ ──→ processData() → batch write to Firestore
    טופס הוספה ──→ addDoc() to Firestore
```

**השינוי המרכזי:** הנתונים כבר לא נשמרים רק ב-state של React — הם חיים ב-Firestore, ו-React מאזין לשינויים.

---

## Milestones

### Milestone 1: תשתית Firebase
**מטרה:** חיבור הפרויקט ל-Firebase והצגת נתונים חיים

| פאזה | תיאור | קבצים מושפעים |
|------|--------|---------------|
| 1.1 | הקמת פרויקט Firebase + Firestore | Firebase Console (ידני) |
| 1.2 | התקנת Firebase SDK + קובץ config | `package.json`, `lib/firebase.ts` [NEW] |
| 1.3 | יצירת שכבת נתונים — Firestore service | `lib/firestoreService.ts` [NEW] |
| 1.4 | החלפת data flow — מקובץ ל-Firestore | `App.tsx`, `hooks/useFirestoreData.ts` [NEW] |
| 1.5 | שמירת הפילטרים והגרפים כפי שהם | אימות בלבד |

### Milestone 2: כתיבת נתונים
**מטרה:** הוספה, עריכה ומחיקה של נתונים דרך הממשק

| פאזה | תיאור | קבצים מושפעים |
|------|--------|---------------|
| 2.1 | טופס הוספת שורת מכירה חדשה | `components/forms/AddSaleForm.tsx` [NEW] |
| 2.2 | עריכת שורה קיימת (inline או modal) | `components/dashboard/DataPreview.tsx` |
| 2.3 | מחיקת שורה עם אישור | `components/dashboard/DataPreview.tsx` |

### Milestone 3: ייבוא קבצים ל-Firebase
**מטרה:** שמירת אפשרות ייבוא CSV/XLSX — אבל הנתונים נשמרים ב-Firestore

| פאזה | תיאור | קבצים מושפעים |
|------|--------|---------------|
| 3.1 | שינוי FileUploader — במקום useState, כתיבה ל-Firestore | `components/upload/FileUploader.tsx`, `lib/firestoreService.ts` |
| 3.2 | הצגת progress bar ותוצאות ייבוא | `components/upload/FileUploader.tsx` |

### Milestone 4 (עתידי): אימות משתמשים
> **לא בסקופ הנוכחי** — תרשים לעתיד

| פאזה | תיאור |
|------|--------|
| 4.1 | Firebase Authentication setup |
| 4.2 | Login/Register UI |
| 4.3 | Security Rules — הגבלת גישה |
| 4.4 | הרשאות משתמשים (roles) |

---

## 🗂️ קבצים חדשים (צפויים)

| קובץ | תיאור |
|------|--------|
| `src/lib/firebase.ts` | Firebase config & initialization |
| `src/lib/firestoreService.ts` | CRUD operations (add, update, delete, subscribe) |
| `src/hooks/useFirestoreData.ts` | Real-time listener hook (replaces file upload flow) |
| `src/components/forms/AddSaleForm.tsx` | טופס הוספת מכירה |

---

## ⚠️ נקודות חשובות

1. **Security Rules פתוחות** — בשלב זה `allow read, write: if true;` — חייב להחמיר לפני שמוסיפים משתמשים נוספים
2. **העלאת קבצים גדולים** — Firestore batch write מוגבל ל-500 documents per batch. צריך לפצל קבצים גדולים
3. **חיוב Firebase** — Spark (חינמי) מאפשר 50K reads/day ו-20K writes/day. מספיק לשימוש אישי
4. **אין backend** — כל הפעולות ישירות מהדפדפן ל-Firestore (client SDK)
