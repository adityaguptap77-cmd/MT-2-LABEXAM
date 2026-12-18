# MT2-LABEXAM — College Event Registration Application (Set G)

A Node.js & Express.js REST API (Part A) and MongoDB query suite (Part B) for managing college cultural fest events and student seat bookings.

## Project Structure

```text
MT2-LABEXAM/
|-- package.json
|-- .gitignore
|-- README.md
|-- expressApp.js
|-- events.mongodb.js
|-- screenshots/
```

## Setup & Installation

1. Ensure **Node.js** (v18+ with ES Modules support) and **MongoDB** are installed.
2. Install dependencies:
   ```bash
   npm install
   ```

---

## Part A: Express.js REST API (`expressApp.js`)

Part A stores events in an in-memory JavaScript array and listens on port `3000`.

### Run the Server

```bash
node expressApp.js
```

Expected console output:

```text
Express Server running at http://localhost:3000
```

### Endpoints

| Method | Endpoint | Description | Status Codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Returns fest welcome page (HTML) | `200` |
| `GET` | `/rules` | Returns three event rules in a `<ul>` list (HTML) | `200` |
| `GET` | `/events` | Returns all events as JSON | `200` |
| `GET` | `/events/:id` | Returns a single event by `id` | `200`, `404` |
| `POST` | `/events` | Adds a new event (validates fields, positive `fee`, unique `id`) | `201`, `400`, `409` |
| `PUT` | `/events/:id` | Updates event details without changing `id` | `200`, `400`, `404` |
| `DELETE` | `/events/:id` | Deletes an event by `id` | `200`, `404` |
| `POST` | `/events/:id/register` | Registers one student (`seatsLeft` decremented by 1) | `200`, `400`, `404` |
| `*` | Unknown routes | Returns JSON error for unknown endpoints | `404` |
| Middleware | Error handler | Returns `400` for invalid JSON body, `500` for server errors | `400`, `500` |

### Sample `POST /events` Request

```json
{
  "id": 4,
  "name": "Poster Making",
  "club": "Art Club",
  "category": "Cultural",
  "fee": 80,
  "seatsLeft": 25
}
```

Expected Response (`201 Created`):

```json
{
  "message": "Event added successfully",
  "event": {
    "id": 4,
    "name": "Poster Making",
    "club": "Art Club",
    "category": "Cultural",
    "fee": 80,
    "seatsLeft": 25
  }
}
```

---

## Part B: MongoDB Queries (`events.mongodb.js`)

Part B contains the MongoDB database setup and queries **Q5–Q9** for `eventsDB.events`.

### Run in `mongosh` or MongoDB Compass

1. Start MongoDB (`mongod`).
2. Open `mongosh` (or the MongoDB Compass shell) and run the setup and queries in `events.mongodb.js` in order:
   ```bash
   mongosh --file events.mongodb.js
   ```

### Summary of Queries

- **Setup**: Switches to `eventsDB` and inserts the 6 initial event documents.
- **Q5 (`insertOne` + `find`)**: Inserts event `id: 7` (`"AI Workshop"`, Coding Club, Technical, fee `180`, seatsLeft `25`) and lists all `Technical` events (`id` 1, 3, 7).
- **Q6 (Projection + Range)**: Displays only `name` and `fee` (excluding `_id`) for events with `fee` between `100` and `250` inclusive (5 events).
- **Q7 (`$in` + `$gte` + `sort`)**: Lists `Technical` and `Business` events with `seatsLeft >= 1`, sorted by `fee` ascending (`id` 7, 1, 5, 3).
- **Q8 (`$inc` + `$addToSet`)**: Increases `fee` of all `Cultural` events by `25` and adds `"featured"` to `tags` of event `id: 1` without creating duplicates.
- **Q9 (`bulkWrite` with `ordered: true`)**: Executes in order: inserts event `id: 8`, decrements `seatsLeft` of event `4` by `5`, upserts event `id: 12` with `fee: 120`, and deletes all events with `seatsLeft: 0`.

---

## Screenshots

Application, Postman API, and MongoDB query screenshots are stored in [`screenshots/`](./screenshots).
