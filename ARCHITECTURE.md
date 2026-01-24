# Mini Support Desk – Architecture

## 1. High-Level Architecture

**Frontend (Next.js / React)** communicates with **Backend (Node.js + Express)** over REST APIs using JSON.

```
Browser
  ↓ HTTP (JSON)
Next.js (App Router)
  ↓ fetch / React Query
Express API
  → Controllers
    → Services
      → Repositories
        → Data Store (in-memory / DB-ready)
```
The application follows a client–server architecture.

- The Next.js frontend communicates with the backend via REST APIs over HTTP using JSON.
- The Node.js (Express) backend exposes RESTful endpoints for managing tickets and comments.
- The backend interacts with the database through Prisma ORM, which provides abstraction, type safety, and easier migrations.

### Backend Layers / Modules

The backend is organized using a layered architecture:

- **Routes** – Define API endpoints and map them to controllers
- **Controllers** – Handle HTTP request/response logic and status codes
- **Services** – Contain core business logic
- **Repositories** – Encapsulate database access using Prisma
- **Validations** – Centralized input validation using Zod schemas
- **Swagger** – used for API documentation.

This separation ensures clear responsibilities and keeps the system maintainable and testable.

### Frontend Architecture Decisions

#### Search Strategy

- Server-side search is used for tickets.
- Search (q) is applied on title and description via backend.
- Chosen for better scalability and database-level optimizations.

#### State Management

- React Query is used for server state (tickets, comments).
- Provides caching, loading, and error handling out of the box.
- Local UI state is handled using React component state.

---

## 2. Data Model Decisions

- **Ticket** and **Comment** are modeled as separate entities to keep concerns isolated.
- A **one-to-many relationship** exists where a ticket can have multiple comments.
- **UUIDs** are used as primary identifiers to avoid predictability and ensure uniqueness.
- status and priority are modeled as **enums** to prevent invalid states and enforce consistency.


---

## 3. Scalability Considerations

### Large Ticket Lists & Pagination

- Pagination is implemented using `page` and `limit` parameters to avoid loading large datasets at once.
- Sorting by `createdAt` is handled at the database level.

### Search Performance

- Search is implemented **server-side** using query parameters (e.g., `q`).
- Filtering is applied on both `title` and `description` fields.
- Frequently queried fields such as `status`, `priority`, and `createdAt` can be indexed for better performance.

Future Scalability

- The service and repository layers allow easy migration to caching solutions like Redis.
- Prisma enables seamless switching or optimization of the underlying database without major refactoring.

---

## 4. Reliability & Error Handling

### Validation & Error Handling

- All incoming requests are validated using **Zod** at the API boundary.
- A centralized error-handling middleware ensures consistent error responses.
- Proper HTTP status codes are returned for validation errors, not-found cases, and server errors.

### Edge Case Handling

- Defensive checks for invalid or non-existent ticket/comment IDs.
- Preventing invalid state transitions (e.g., updating already resolved tickets, if applicable).

### Soft Delete Strategy

- Tickets are **soft deleted** instead of being permanently removed from the database.
- A boolean flag such as `isDeleted` is used.
- Soft-deleted tickets are excluded from normal queries by default.

### Why soft delete?

- Prevents accidental data loss
- Allows recovery or auditing in the future
- Aligns with real-world support systems where ticket history is important

---

## 5. Tradeoffs & Intentional Omissions

To keep the assignment focused and time-bound, the following were intentionally skipped:

- **Authentication & Authorization** (assumed trusted users)
- **Real-time updates** (WebSockets)
- **Advanced role-based permissions**
- **Full-text search engine integration**

These can be added later without major architectural changes due to the current layering.

---