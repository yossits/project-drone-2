# Project Drone #2

מערכת בקרת רחפן מלאה עם Backend (FastAPI) ו-Frontend (React + TypeScript).

## מבנה הפרויקט

הפרויקט בנוי כ-Monorepo עם הפרדה ברורה בין Backend ו-Frontend:

```
project_num_2/
│
├── backend/              # Backend - FastAPI + Python
│   ├── app/
│   │   ├── api/         # Routers בלבד
│   │   ├── core/        # הגדרות מערכת, config
│   │   ├── services/    # לוגיקה עסקית
│   │   ├── mavlink/     # MAVLink ו-FCConnectionManager
│   │   └── models/      # מודלים Pydantic
│   ├── requirements.txt
│   └── main.py
│
├── frontend/            # Frontend - React + TypeScript + Vite
│   ├── src/
│   │   ├── pages/       # עמודים
│   │   ├── components/  # קומפוננטות
│   │   ├── hooks/       # React hooks
│   │   └── theme/       # Theme system
│   └── package.json
│
├── cursor.md            # חוקי הפרויקט
└── README.md
```

## ארכיטקטורה

### Backend

הארכיטקטורה מבוססת על עקרון מודולריות מוחלטת:

- **app/api** - Routers בלבד, ללא לוגיקה עסקית
- **app/core** - הגדרות מערכת, config, utils
- **app/services** - כל הלוגיקה העסקית
- **app/mavlink** - כל הקוד הקשור ל-MAVLink
- **app/models** - מודלים Pydantic בלבד

### Frontend

הארכיטקטורה מבוססת על React + TypeScript עם:

- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library
- **React Router** - Routing
- **Theme System** - Light/Dark mode

## דרישות מערכת

### Backend

- Python 3.10+
- pip

### Frontend

- Node.js 18+
- npm או yarn

## התקנה והרצה

### Backend

1. התקן את התלויות:

```bash
cd backend
pip install -r requirements.txt
```

2. הרץ את השרת:

```bash
uvicorn main:app --reload
```

השרת יעלה על `http://localhost:8000`

3. בדוק את ה-API:

- Health check: `http://localhost:8000/api/health`
- Status: `http://localhost:8000/api/status`

### Frontend

1. התקן את התלויות:

```bash
cd frontend
npm install
```

2. הרץ את שרת הפיתוח:

```bash
npm run dev
```

האפליקציה תעלה על `http://localhost:5173`

3. Build לייצור:

```bash
npm run build
```

## עמודים

האפליקציה כוללת את העמודים הבאים:

- **Dashboard** - מסך ראשי
- **Flight Controller** - ניהול Flight Controller
- **Flight Map** - מפה ויזואלית
- **Ground Control Station** - תחנת בקרה קרקעית
- **Modem** - ניהול מודם
- **Camera** - ניהול מצלמה
- **Networks** - ניהול רשתות
- **Users** - ניהול משתמשים
- **Application** - הגדרות אפליקציה

## פיתוח

### חוקי פיתוח

כל החוקים והכללים מוגדרים בקובץ `cursor.md`. חשוב לקרוא אותו לפני התחלת פיתוח.

עקרונות מרכזיים:

- כל הקוד באנגלית
- כל ההערות בעברית
- מודולריות מוחלטת
- אין לוגיקה ב-api (רק ב-services)
- רספונסיביות חובה (Mobile/Tablet/Desktop)

### תיקיות נוספות

אם צריך ליצור תיקיות חדשות, יש לבקש אישור מפורש לפני.

## TODO

- [ ] הוספת pymavlink ל-requirements.txt
- [ ] הוספת משתני סביבה ל-config.py
- [ ] הוספת אייקונים ל-Sidebar
- [ ] הוספת user menu ל-Header
- [ ] פיתוח לוגיקה עסקית ב-services
- [ ] פיתוח מודלים ב-models
- [ ] פיתוח תקשורת MAVLink ב-mavlink

## רישיון

פרויקט פרטי
