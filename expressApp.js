import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

const events = [
  {
    id: 1,
    name: "Web Dev Bootcamp",
    club: "Coding Club",
    category: "Technical",
    fee: 200,
    seatsLeft: 30,
  },
  {
    id: 2,
    name: "Photography Walk",
    club: "Photo Club",
    category: "Cultural",
    fee: 100,
    seatsLeft: 15,
  },
  {
    id: 3,
    name: "24-Hour Hackathon",
    club: "Coding Club",
    category: "Technical",
    fee: 300,
    seatsLeft: 12,
  },
];

const STRING_FIELDS = ["name", "club", "category"];
const UPDATABLE_FIELDS = [...STRING_FIELDS, "fee", "seatsLeft"];

const findEventIndexOr404 = (req, res) => {
  const parsedId = Number(req.params.id);
  const eventIndex =
    Number.isInteger(parsedId) && parsedId > 0
      ? events.findIndex((item) => item.id === parsedId)
      : -1;

  if (eventIndex === -1) {
    res.status(404).json({ message: "Event not found" });
    return -1;
  }

  return eventIndex;
};

const validateEventPayload = (payload, { requireAll }) => {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return "Request body must be a JSON object";
  }

  if (requireAll) {
    const requiredFields = ["id", ...UPDATABLE_FIELDS];
    const hasMissingField = requiredFields.some(
      (field) => payload[field] === undefined || payload[field] === null
    );
    if (hasMissingField) {
      return "All fields (id, name, club, category, fee, seatsLeft) are required";
    }

    if (typeof payload.id !== "number" || !Number.isInteger(payload.id) || payload.id <= 0) {
      return "Event id must be a positive integer";
    }
  } else if (!UPDATABLE_FIELDS.some((field) => payload[field] !== undefined)) {
    return "Provide at least one field to update (name, club, category, fee, seatsLeft)";
  }

  for (const field of STRING_FIELDS) {
    const value = payload[field];
    if (value !== undefined && (typeof value !== "string" || value.trim().length === 0)) {
      return `${field} must be a non-empty string`;
    }
  }

  if (
    payload.fee !== undefined &&
    (typeof payload.fee !== "number" || !Number.isFinite(payload.fee) || payload.fee <= 0)
  ) {
    return "Fee must be a positive number";
  }

  if (
    payload.seatsLeft !== undefined &&
    (typeof payload.seatsLeft !== "number" || !Number.isInteger(payload.seatsLeft) || payload.seatsLeft < 0)
  ) {
    return "seatsLeft must be a non-negative integer";
  }

  return null;
};

app.get("/", (req, res) => {
  res.status(200).send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>College Cultural Fest - Event Registration</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 720px; margin: 40px auto; padding: 0 20px; line-height: 1.6; color: #222; }
    h1 { color: #1a4d8f; }
    a { color: #1a4d8f; text-decoration: none; margin-right: 16px; }
    a:hover { text-decoration: underline; }
  </style>
</head>
<body>
  <h1>Welcome to the Annual College Cultural Fest!</h1>
  <p>Explore exciting technical, cultural, and business events organized by our student clubs and register your seat early.</p>
  <p>
    <a href="/rules">View Event Rules</a>
    <a href="/events">Browse Events (JSON)</a>
  </p>
</body>
</html>`);
});

app.get("/rules", (req, res) => {
  res.status(200).send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Event Rules - College Cultural Fest</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 720px; margin: 40px auto; padding: 0 20px; line-height: 1.6; color: #222; }
    h1 { color: #1a4d8f; }
    li { margin-bottom: 8px; }
    a { color: #1a4d8f; text-decoration: none; }
    a:hover { text-decoration: underline; }
  </style>
</head>
<body>
  <h1>College Cultural Fest - Event Rules</h1>
  <ul>
    <li>All participants must carry a valid college ID card during event check-in.</li>
    <li>Seat registration is confirmed on a first-come, first-served basis while seats remain available.</li>
    <li>Participants must report to the event venue at least 15 minutes before the scheduled start time.</li>
  </ul>
  <p><a href="/">Back to Home</a></p>
</body>
</html>`);
});

app.get("/events", (req, res) => {
  res.status(200).json(events);
});

app.get("/events/:id", (req, res) => {
  const eventIndex = findEventIndexOr404(req, res);
  if (eventIndex === -1) return;

  res.status(200).json(events[eventIndex]);
});

app.post("/events", (req, res) => {
  const validationError = validateEventPayload(req.body, { requireAll: true });
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const { id, name, club, category, fee, seatsLeft } = req.body;
  if (events.some((item) => item.id === id)) {
    return res.status(409).json({ message: `Event with id ${id} already exists` });
  }

  const newEvent = {
    id,
    name: name.trim(),
    club: club.trim(),
    category: category.trim(),
    fee,
    seatsLeft,
  };

  events.push(newEvent);

  return res.status(201).json({
    message: "Event added successfully",
    event: newEvent,
  });
});

app.put("/events/:id", (req, res) => {
  const eventIndex = findEventIndexOr404(req, res);
  if (eventIndex === -1) return;

  const validationError = validateEventPayload(req.body, { requireAll: false });
  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  const existingEvent = events[eventIndex];
  const { name, club, category, fee, seatsLeft } = req.body;

  if (name !== undefined) existingEvent.name = name.trim();
  if (club !== undefined) existingEvent.club = club.trim();
  if (category !== undefined) existingEvent.category = category.trim();
  if (fee !== undefined) existingEvent.fee = fee;
  if (seatsLeft !== undefined) existingEvent.seatsLeft = seatsLeft;

  return res.status(200).json({
    message: "Event updated successfully",
    event: existingEvent,
  });
});

app.delete("/events/:id", (req, res) => {
  const eventIndex = findEventIndexOr404(req, res);
  if (eventIndex === -1) return;

  const [deletedEvent] = events.splice(eventIndex, 1);

  return res.status(200).json({
    message: "Event deleted successfully",
    event: deletedEvent,
  });
});

app.post("/events/:id/register", (req, res) => {
  const eventIndex = findEventIndexOr404(req, res);
  if (eventIndex === -1) return;

  const event = events[eventIndex];
  if (event.seatsLeft <= 0) {
    return res.status(400).json({ message: "No seats left for this event" });
  }

  event.seatsLeft -= 1;

  return res.status(200).json({
    message: "Student registered successfully",
    event,
  });
});

app.use((req, res) => {
  res.status(404).json({
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  console.error(err);
  return res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
