# 🛠 Mini Support Desk

Mini Support Desk is a simple ticket management system where users can create, view, update, and manage support tickets along with comments.

The project demonstrates clean API design, scalable frontend architecture, and proper separation of concerns between layers.

---

## Tech Stack

### Frontend
- **Next.js (App Router)**
- **TypeScript**
- **@tanstack/react-query** for server-state management & caching
- Tailwind CSS
- Day.js
- Zod for basic form validation

### Backend
- **Node.js + Express**
- **Prisma ORM**
- PostgreSQL
- Zod for request validation
- Swagger (OpenAPI) for API documentation

---

## Features

### Tickets
- Create, view, update tickets
- Filter by **status** and **priority**
- Search by title and description
- Sort by created date
- Pagination support

### Comments
- Add comments to tickets
- Paginated comment loading
- Comment history preserved

### Soft Delete (Production-ready)
- Tickets are **soft deleted**, not physically removed
- Deleted tickets do not appear in lists or detail views

---

## Architecture Overview

### Project Structure

```
frontend/
backend/
README.md
ARCHITECTURE.md
```

### Frontend Structure
```
frontend/
├─ public/          # Static assets
├─ src/
│ ├─ app/           # Next.js App Router pages
│ ├─ components/    # Reusable UI components
│ ├─ lib/           # Utility functions & helpers
│ ├─ schema/        # Client-side validation schemas
│ ├─ services/      # API layer (fetch/axios wrappers)
│ └─ types/         # Shared TypeScript types
```

### Backend Structure
```
backend/
├─ prisma/          # Prisma schema, migrations, seed data
├─ src/
│ ├─ routes/        # API route definitions
│ ├─ controller/    # HTTP request/response handling
│ ├─ services/      # Business logic layer
│ ├─ repositories/  # Database access using Prisma
│ ├─ models/        # Domain models / data shapes
│ └─ validations/   # Zod request validation schemas
├─ app.js           # Express app configuration
├─ server.js        # Application entry point
├─ swagger.js       # Swagger / OpenAPI setup
```

The backend follows a **layered architecture**:

`Routes → Controllers → Services → Repositories`

---

## API Endpoints

### Tickets
- `GET /tickets`
- `POST /tickets`
- `GET /tickets/:id`
- `PATCH /tickets/:id`
- `DELETE /tickets/:id` (soft delete)

### Comments
- `GET /tickets/:id/comments`
- `POST /tickets/:id/comments`

### API Documentation
Swagger UI available at:
```
/api-docs
```

---

## Local Setup

### Prerequisites
- Node.js >= 18
- npm or yarn
- PostgreSQL or SQLite

---

### Backend Setup
```bash
cd backend
npm install
npm run migrate
npm run seed
npm run dev
```

Backend runs on:
```
http://localhost:4000
```

---

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:
```
http://localhost:3000
```

---

## Design Decisions & Trade-offs

- Focused on clean architecture and correctness over advanced UI
- Authentication and authorization intentionally skipped (out of scope)
- Single user system assumed for simplicity
- Soft delete implemented only for tickets (comments preserved for history)
- Prisma chosen for type safety and easy scalability

---

## Future Improvements

- Authentication & authorization
- Restore deleted tickets
- Role-based access (Admin / User)
- Optimistic UI updates
- End-to-end testing
- OpenAPI-based frontend type generation


---

## Author

**Ankuj Pandey**  
Full-Stack Developer