# Event Management & Registration Platform

A full-stack web application that enables organizations to create, publish, and manage events while allowing users to register for events online.

## Project Overview

The Event Management Platform is designed to simplify event creation, event publishing, and registration management through a centralized dashboard.

Organizations can manage their events, monitor registrations, and organize event-related information efficiently.

## Features

- **User Authentication:** User signup and login functionality.
- **Organization Management:** Organization data management.
- **Event Management:** Create and manage events.
- **Event Registration:** Allow users to register for events.
- **Dashboard:** Centralized interface for managing platform activities.
- **Database Integration:** MongoDB database connectivity.
- **Responsive Interface:** Modern React-based frontend.

## Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| Vite | Frontend development server |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modeling |
| JavaScript | Application development |
| CSS | Styling |

## Project Structure

```text
event-platform/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── Dashboard.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── .gitignore
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/tushargurnani8-create/event-management-platform.git
```

### 2. Navigate to the Project

```bash
cd event-management-platform
```

### 3. Install Root Dependencies

```bash
npm install
```

### 4. Install Frontend Dependencies

```bash
cd client
npm install
```

### 5. Install Backend Dependencies

```bash
cd ../server
npm install
```

### 6. Configure Environment Variables

Create a `.env` file inside the `server` folder.

Use `server/.env.example` as the reference and configure your MongoDB connection string and other required environment variables.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

## Running the Application

### Start Backend

Open a terminal:

```bash
cd server
npm run dev
```

### Start Frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open the frontend in your browser:

```text
http://localhost:5173
```

## Database

The application uses MongoDB Atlas for cloud database storage.

MongoDB connection is configured through environment variables and the backend database configuration.

## Future Enhancements

- Event search and filtering.
- Advanced registration management.
- Event analytics and reporting.
- Email notifications.
- Improved mobile experience.

## Author

**Tushar Gurnani**

GitHub: [@tushargurnani8-create](https://github.com/tushargurnani8-create)

## Repository

[Event Management & Registration Platform](https://github.com/tushargurnani8-create/event-management-platform)

---

**Developed as a Full Stack Web Development Project.**
