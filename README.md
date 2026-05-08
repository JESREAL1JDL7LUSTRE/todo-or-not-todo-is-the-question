# Todo or Not Todo — Is the Question

A full-stack todo management application built with **React + Vite** on the frontend and **Node.js + Express + SQLite** on the backend. Users can register, log in, create and manage their personal todos, mark favorites, and search through their task list in real time.

---

## Project Description

This application was built as a full-stack technical assessment. It demonstrates:

- JWT-based authentication (register & login)
- Full CRUD operations on todos, scoped per user
- Real-time search and filtering
- Persistent favorites via `localStorage`
- Responsive 3-column / 2-column / 1-column grid layout
- Clean, component-driven UI using **shadcn/ui**

---

## Tech Stack

| Layer     | Technology                          |
|-----------|-------------------------------------|
| Frontend  | React 18, Vite, TypeScript          |
| Routing   | React Router DOM v6                 |
| UI        | shadcn/ui, Tailwind CSS, Lucide Icons |
| Backend   | Node.js, Express                    |
| Database  | SQLite via Sequelize ORM            |
| Auth      | JWT (`jsonwebtoken`), MD5 passwords |

---

## Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- **Git**

---

## Setup & Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/todo-or-not-todo-is-the-question.git
cd todo-or-not-todo-is-the-question
```

---

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```env
PORT=5000
JWT_SECRET=your_super_secret_key_here
```

Start the backend server:

```bash
npm run dev
```

The API will be available at `http://localhost:5000`.

---

### 3. Frontend setup

```bash
cd frontend
npm install
```

#### Install and configure shadcn/ui

shadcn/ui requires Tailwind CSS to be set up first. If starting from scratch with Vite:

```bash
# 1. Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# 2. Initialize shadcn/ui (follow the prompts — choose "Default" style, "Slate" base color)
npx shadcn@latest init
```

#### Add the shadcn/ui components used in this project

```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add dialog
npx shadcn@latest add input
npx shadcn@latest add label
npx shadcn@latest add badge
npx shadcn@latest add tabs
npx shadcn@latest add textarea
```

Start the frontend dev server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## How to Run the Application

Make sure both servers are running simultaneously:

```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Frontend
cd frontend && npm run dev
```

Then open your browser and navigate to:

```
http://localhost:5173
```

You will be greeted with a login modal. Register a new account, then sign in to start managing your todos.

---

## shadcn/ui Components Used

| Component  | Used In                                              |
|------------|------------------------------------------------------|
| `Button`   | All action buttons (Add, Delete, Favorite, Logout)   |
| `Card`     | Todo item display grid (`TodoCard`)                  |
| `Dialog`   | Add Todo modal, Delete confirmation, Login modal     |
| `Input`    | Login form, Register form, Add Todo form             |
| `Label`    | Form field labels across all dialogs                 |
| `Badge`    | Todo status indicator (`Pending` / `Done`)           |
| `Tabs`     | All Todos / Favorites tab switcher on Home page      |
| `Textarea` | Description field in Add Todo dialog                 |

---

## Data Source Approach

### Backend
All todos are stored in a **SQLite database** via Sequelize ORM. Each todo is associated with the authenticated user through a `userId` foreign key. The backend exposes a REST API at `/api/todos` and `/api/auth`.

### Authentication
Users authenticate via `/api/auth/login`, which returns a **JWT token** valid for 24 hours. The token is stored in `localStorage` and attached as a `Bearer` token on every subsequent API request.

### Persistence Strategy
- **Todos** — fetched from the backend on app load and cached in `localStorage` to prevent UI flicker on page refresh. The cache is updated in sync with every create/delete operation.
- **Favorites** — stored entirely in `localStorage` (user preference, not synced to the backend).

---

## Project Structure

```
├── backend/
│   ├── config/
│   │   └── database.js         # Sequelize + SQLite config
│   ├── controllers/
│   │   ├── authController.js   # Register & login logic
│   │   └── todoController.js   # CRUD operations
│   ├── middleware/
│   │   └── auth.js             # JWT verification middleware
│   ├── models/
│   │   ├── User.js
│   │   └── Todo.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── todoRoute.js
│   └── index.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── common/
    │   │   │   ├── AddTodoDialog.tsx
    │   │   │   ├── DeleteDialog.tsx
    │   │   │   ├── LoginModal.tsx
    │   │   │   ├── SearchBar.tsx
    │   │   │   ├── TodoCard.tsx
    │   │   │   └── TodoDetail.tsx
    │   │   └── ui/             # shadcn/ui generated components
    │   ├── hooks/
    │   │   └── useTodos.ts
    │   ├── pages/
    │   │   ├── Home.tsx
    │   │   └── TodoDetailPage.tsx
    │   ├── types/
    │   │   └── index.ts
    │   └── main.tsx
    └── index.html
```

---

## API Endpoints

### Auth
| Method | Endpoint             | Description         | Auth required |
|--------|----------------------|---------------------|---------------|
| POST   | `/api/auth/register` | Register a new user | No            |
| POST   | `/api/auth/login`    | Login, returns JWT  | No            |

### Todos
| Method | Endpoint           | Description              | Auth required |
|--------|--------------------|--------------------------|---------------|
| GET    | `/api/todos`       | Get all todos for user   | Yes           |
| GET    | `/api/todos/:id`   | Get a single todo        | Yes           |
| POST   | `/api/todos`       | Create a new todo        | Yes           |
| PUT    | `/api/todos/:id`   | Update a todo            | Yes           |
| DELETE | `/api/todos/:id`   | Delete a todo            | Yes           |

---

## License

This project was created as part of a technical assessment for Syntactics Inc.