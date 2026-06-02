# ClassTrack

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=20232A)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?style=for-the-badge&logo=express&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-Node-003B57?style=for-the-badge&logo=sqlite&logoColor=white)

ClassTrack is a web application for private teachers to manage students, lesson schedules, and a simple financial overview in one place.

> Portuguese version: [README.md](README.md)

## About the Project

ClassTrack was built to centralize common tasks involved in managing private lessons. The application lets teachers view their weekly schedule, manage students, track lesson content, and monitor an estimated monthly income.

The project includes a React frontend powered by Vite and an Express API using local SQLite persistence through the `node:sqlite` module.

## Features

- Weekly lesson schedule grouped by day.
- Student registration.
- Editing of schedules, lesson duration, and monthly payment.
- Tracking and updating the content covered with each student.
- Student removal.
- Financial panel with monthly total.
- Simple monthly income chart.
- Approximate hourly/class rate calculation.
- Local persistence with SQLite.

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- Node.js
- Express
- SQLite (`node:sqlite`)

## Prerequisites

Before you start, make sure you have installed:

- Node.js 24 or higher
- npm

> The backend uses `node:sqlite`, which is available in recent Node.js versions. Depending on the version used, Node may display an experimental feature warning when starting the API.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/your-username/classtrack.git
```

Go to the project folder:

```bash
cd classtrack
```

Install dependencies:

```bash
npm install
```

Initialize the database:

```bash
npm run db:init
```

Start the API:

```bash
npm run api
```

In another terminal, start the frontend:

```bash
npm run dev
```

Open in your browser:

```text
http://localhost:5173
```

By default, the API runs at:

```text
http://localhost:3333
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server. |
| `npm run api` | Starts the Express API. |
| `npm run db:init` | Creates the tables and inserts sample data if the database is empty. |
| `npm run build` | Builds the frontend for production. |
| `npm run preview` | Serves a local preview of the production build. |

## Environment Variables

The frontend uses the variable below to define the API base URL:

```bash
VITE_API_BASE_URL=http://localhost:3333/api
```

If the variable is not defined, the application uses `/api` as the default value.

## Project Structure

```text
ClassTrack/
  data/              Local SQLite database generated during development
  server/            Express API, database connection, and table initialization
  src/               React interface
  src/components/    Application components
  src/data/          Interface helper data
  index.html         Vite HTML entry point
  package.json       Scripts and dependencies
  vite.config.js     Vite configuration
```

## Database

The local database is created at:

```text
data/classtrack.db
```

This file is generated locally and should not be pushed to GitHub. It is already listed in `.gitignore`.

## API Endpoints

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Checks whether the API is running. |
| `GET` | `/api/students` | Lists registered students. |
| `POST` | `/api/students` | Creates a new student. |
| `PUT` | `/api/students/:id` | Updates a student's data. |
| `DELETE` | `/api/students/:id` | Removes a student. |

## Build

To generate the production build:

```bash
npm run build
```

The final files will be generated in the `dist/` folder.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for more details.
