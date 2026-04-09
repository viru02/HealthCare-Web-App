# HealthCare Web Application

Full-stack HealthCare web app built with:
- **Frontend:** React + Vite, Material UI, React Bootstrap, Redux Toolkit
- **Backend:** Node.js + Express, MySQL, RESTful APIs, JWT authentication

## Project Structure

- `frontend/` React client application
- `backend/` Node.js REST API server
- `backend/sql/schema.sql` MySQL schema

## Backend Setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Backend runs at `http://localhost:5000`.

### Main API Endpoints

- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login and receive JWT
- `GET /api/patients` - List patients (JWT required)
- `POST /api/patients` - Create patient (JWT required)
- `GET /api/appointments` - List appointments (JWT required)
- `POST /api/appointments` - Create appointment (JWT required)

## Database Setup (MySQL)

Run the schema:

```bash
mysql -u root -p < backend/sql/schema.sql
```

Update database credentials in `backend/.env`.

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## Login Flow

1. Register via backend API (e.g., Postman).
2. Login from frontend `/login`.
3. JWT token is stored in `localStorage` and automatically attached to protected API requests.
