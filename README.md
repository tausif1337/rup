# rup

An e-commerce shop with a Django REST API backend and a Next.js storefront.

## Tech stack

| Layer    | Tech                                                        |
|----------|------------------------------------------------------------|
| Backend  | Django 4.2, Django REST Framework, django-filter, MySQL    |
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4           |
| Database | MySQL (XAMPP) — `utf8mb4`                                  |

## Project layout

```
rup/
├── backend/      # Django project (config) + catalog app (REST API)
└── frontend/     # Next.js app (App Router)
```

## Prerequisites

- Python 3.12+
- Node.js 18+
- MySQL running (XAMPP), database named `shop`

## Backend setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # macOS/Linux
pip install -r requirements.txt
python manage.py migrate
python manage.py seed          # seed sample catalog data
python manage.py runserver
```

API serves at `http://127.0.0.1:8000/`.

Database config lives in [backend/config/settings.py](backend/config/settings.py)
(`DATABASES`). Defaults to MySQL on `127.0.0.1:3306`, user `root`, no password —
adjust for your environment. The bundled `SECRET_KEY` is a dev placeholder; set a
real one before deploying.

## Frontend setup

```bash
cd frontend
npm install
npm run dev
```

Storefront serves at `http://localhost:3000/`.

## License

Not yet specified.
