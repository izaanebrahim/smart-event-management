# Smart Event Management System (EventPro)

A full-stack web application for organising events and taking part in them. **Organizers** create venues and events; **participants** browse events, register, pay and leave feedback. Everything is stored in a normalised **MySQL** database behind a **Node.js / Express** REST API.

Built as a DBMS mini project.

---

## Features

**For participants**
- Browse upcoming events with their venue, date and organizer
- Register for an event (duplicate registrations are blocked)
- Pay for a registration by UPI, credit card, debit card or net banking (payments are recorded, not processed)
- Rate an event from 1 to 5 and leave a comment (one review per event)
- A dashboard with your registrations, payments and feedback

**For organizers**
- Create, edit and delete venues (name, location, capacity)
- Create, edit and delete events, and see the events you organise
- See who registered for each event, and how many registrations there are

**Platform**
- Sign-up and login with passwords hashed using bcrypt
- JWT authentication (24-hour tokens) with role-based access: organizer-only routes are protected by middleware
- Average rating and review count per event

## Tech stack

| Layer | Technology |
|---|---|
| Database | MySQL 8 |
| Backend | Node.js, Express 4, mysql2 (connection pool, prepared statements) |
| Auth | bcryptjs, jsonwebtoken |
| Frontend | HTML, CSS and vanilla JavaScript, served by Express from `public/` |

The backend follows an **MVC structure**: `routes/` map URLs to `controllers/`, which call `models/` that run the SQL.

---

## Database design

Six tables in the `smart_event_manager` database:

```
Users ─┬──< Events >── Venues
       │      │
       ├──< Registrations >──┘
       │         │
       │         └──< Payments
       └──< Feedback >── Events
```

| Table | Purpose | Key constraints |
|---|---|---|
| `Users` | Organizers and participants | `email` UNIQUE, `role` ENUM('Organizer', 'Participant') |
| `Venues` | Where events take place | `capacity` NOT NULL |
| `Events` | Each event, linked to a venue and an organizer | FKs to `Venues` and `Users` with `ON DELETE SET NULL` |
| `Registrations` | Many-to-many link between users and events | UNIQUE (`user_id`, `event_id`), FKs with `ON DELETE CASCADE` |
| `Payments` | Payment for a registration | `payment_method` and `payment_status` ENUMs, FK to `Registrations` |
| `Feedback` | Rating and comment per user per event | `CHECK (rating BETWEEN 1 AND 5)`, UNIQUE (`user_id`, `event_id`) |

`database.sql` creates the schema, loads sample data (4 users, 4 venues, 4 events, registrations, payments and feedback) and lists example JOIN and aggregate queries: events with venue and organizer, registrations per event, and average rating per event.

---

## Getting started

### Prerequisites
- Node.js 18 or newer
- MySQL 8

### 1. Install

```bash
git clone https://github.com/izaanebrahim/smart-event-management.git
cd smart-event-management
npm install
```

### 2. Create the database

```bash
mysql -u root -p < database.sql
```

Or open `database.sql` in MySQL Workbench and run it.

### 3. Configure

Create a `.env` file in the project root:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=smart_event_manager
JWT_SECRET=any_long_random_string
PORT=3000
```

### 4. Run

```bash
npm start
```

Open **http://localhost:3000**.

### Sample accounts

All sample accounts use the password **`password`**.

| Name | Email | Role |
|---|---|---|
| Arjun Mehta | `arjun@example.com` | Organizer |
| Rahul Verma | `rahul@example.com` | Organizer |
| Priya Sharma | `priya@example.com` | Participant |
| Sneha Patel | `sneha@example.com` | Participant |

---

## API reference

Protected routes need the header `Authorization: Bearer <token>`, using the token returned by login.

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/users/register` | Public |
| POST | `/api/users/login` | Public |
| GET | `/api/users/profile` | Logged in |
| GET | `/api/venues`, `/api/venues/:id` | Public |
| POST, PUT, DELETE | `/api/venues`, `/api/venues/:id` | Organizer |
| GET | `/api/events`, `/api/events/:id` | Public |
| POST, PUT, DELETE | `/api/events`, `/api/events/:id` | Organizer |
| GET | `/api/events/organizer/mine` | Organizer |
| POST | `/api/registrations` | Logged in |
| GET | `/api/registrations/my` | Logged in |
| GET | `/api/registrations/event/:eventId` | Logged in |
| GET | `/api/registrations/event/:eventId/count` | Public |
| DELETE | `/api/registrations/:id` | Logged in |
| POST | `/api/payments` | Logged in |
| GET | `/api/payments`, `/api/payments/my`, `/api/payments/registration/:registrationId` | Logged in |
| POST | `/api/feedback` | Logged in |
| GET | `/api/feedback/my` | Logged in |
| GET | `/api/feedback/event/:eventId`, `/api/feedback/event/:eventId/average` | Public |

## Project structure

```
smart-event-management/
├── config/db.js          MySQL connection pool
├── controllers/          request handling for users, venues, events, registrations, payments, feedback
├── middleware/auth.js    JWT check and organizer-only guard
├── models/               SQL queries for each table
├── routes/               Express routers mounted under /api
├── public/               frontend pages (home, events, venues, dashboard, login, sign-up), CSS and JS
├── database.sql          schema, sample data and example queries
└── server.js             app entry point
```
