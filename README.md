# D&D Battle Organizer

A full-stack web app for Dungeon Masters to build a bestiary and a roster of player characters, then run them through combat encounters with initiative tracking, health management, and tracking for reactions and legendary actions.

It's designed to lighten the load of tracking health, AC, and abilities during combat.

Built for the LaunchCode FlexPath capstone project.

**Author:** Grace Morris — [github.com/grace-morris](https://github.com/grace-morris)

**Video walkthrough:** Soon to come!

---

## Features

**Accounts and access**
- Register a new account and log in
- Role-based access: regular users vs. admin

**Monsters, characters, and encounters**
- Create, view, edit, and delete monsters, player characters, and encounters
- Mark any of them public or private
- Search by name (partial match) and visibility (public / mine / all)
- Sort results by at least two different fields, ascending or descending

**Running an encounter**
- Add monsters and player characters to an encounter, including multiple copies of the same monster
- Track initiative order
- Track health, reactions, and legendary actions for each combatant during a round
- Advance to the next round of combat
- Remove a combatant from an encounter
- "Encounter Ended" state once every combatant has been removed

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Backend | Java 17, Spring Boot, Spring Security (JWT authentication), JdbcTemplate |
| Frontend | React, React Router, Vite |
| Database | MySQL |
| Testing | JUnit (backend), Vitest and Testing Library (frontend) |

---

## Getting Started

### Prerequisites

- Java 17
- Maven 3.9+
- Node.js and npm
- A running MySQL server

### 1. Database setup

Start your local MySQL server, then run the setup script:

```bash
mysql -u root -p < database/create-database.sql
```

The script drops and recreates the `flexpath_final` database and seeds it with an admin account and a regular user account.

> **Note:** The script fully resets the database every time it runs. Any data you've added, including registered accounts, is wiped if you re-run it. Re-run it whenever the schema changes, and expect to re-register your test accounts afterward.

### 2. Backend setup

The backend reads its database connection from `backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/flexpath_final
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD}
```

Your password is read from an environment variable, so it never goes into the repo. Set it in the same terminal where you start the backend:

```bash
export DB_PASSWORD='your-mysql-password'
```

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `DB_PASSWORD` | Yes | none | Your MySQL password |
| `DB_USERNAME` | No | `root` | Your MySQL username |

The export only lasts for that terminal window. If you run the backend from an IDE such as IntelliJ, add `DB_PASSWORD` to the run configuration's environment variables instead.

> **Never commit real credentials to source control.**

Then, from the `backend` directory, start the API:

```bash
cd backend
mvn spring-boot:run
```

The API is available at <http://localhost:8080>.

### 3. Frontend setup

From the `frontend` directory, install dependencies and start the dev server:

```bash
cd frontend
npm install
npm run dev
```

The app is available at the URL Vite prints, typically <http://localhost:5173>.

---

## API Overview

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/login` | Authenticate and receive a JWT |
| POST | `/api/register` | Create a new user account |
| GET | `/api/monsters` | Search monsters (name, type, visibility, sort, pagination) |
| POST | `/api/monsters` | Create a monster |
| PUT | `/api/monsters/{id}` | Update a monster |
| DELETE | `/api/monsters/{id}` | Delete a monster |
| GET | `/api/characters` | Search player characters |
| POST | `/api/characters` | Create a player character |
| PUT | `/api/characters/{id}` | Update a player character |
| DELETE | `/api/characters/{id}` | Delete a player character |
| GET | `/api/encounters` | Search encounters |
| POST | `/api/encounters` | Create an encounter |
| PUT | `/api/encounters/{id}` | Update an encounter |
| DELETE | `/api/encounters/{id}` | Delete an encounter |
| POST | `/api/encounters/{id}/monsters` | Add a monster to an encounter |
| PATCH | `/api/encounters/{id}/monsters/{monsterId}/initiative` | Update a monster's initiative |
| PATCH | `/api/encounters/{id}/monsters/{monsterId}/reaction` | Toggle a monster's reaction used |
| PATCH | `/api/encounters/{id}/monsters/{monsterId}/health` | Update a monster's health |
| DELETE | `/api/encounters/{id}/monsters/{monsterId}` | Remove a monster from an encounter |
| POST | `/api/encounters/{id}/next-round` | Advance the encounter to the next round |

---

## Testing

**Backend** (set `DB_PASSWORD` first, since the backend tests use the same database configuration):

```bash
cd backend
mvn test
```

**Frontend:**

```bash
cd frontend
npm test
```

To check code style on the frontend, run `npm run lint`.

---

## Known Issues / Future Work

- Update the UI to be prettier
- Offer a list of possible options for legendary actions and reactions
- Add spells and spell slot usage
- Let users change more data during an encounter. Right now they can only toggle reactions, initiative, and legendary actions, and change basic data.

---

## License

This project was created for educational purposes as part of the LaunchCode FlexPath program.
