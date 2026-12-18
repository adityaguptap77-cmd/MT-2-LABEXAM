db = db.getSiblingDB("eventsDB");

db.events.drop();

db.events.insertMany([
  { id: 1, name: "Web Dev Bootcamp", club: "Coding Club", category: "Technical", fee: 200, seatsLeft: 30 },
  { id: 2, name: "Photography Walk", club: "Photo Club", category: "Cultural", fee: 100, seatsLeft: 0 },
  { id: 3, name: "24-Hour Hackathon", club: "Coding Club", category: "Technical", fee: 300, seatsLeft: 12 },
  { id: 4, name: "Classical Dance Night", club: "Dance Club", category: "Cultural", fee: 150, seatsLeft: 40 },
  { id: 5, name: "Startup Pitch", club: "E-Cell", category: "Business", fee: 250, seatsLeft: 8 },
  { id: 6, name: "Quiz Mania", club: "Quiz Club", category: "General", fee: 50, seatsLeft: 0 }
]);

db.events.insertOne({
  id: 7,
  name: "AI Workshop",
  club: "Coding Club",
  category: "Technical",
  fee: 180,
  seatsLeft: 25
});

db.events.find({ category: "Technical" });

db.events.find(
  { fee: { $gte: 100, $lte: 250 } },
  { _id: 0, name: 1, fee: 1 }
);

db.events.find({
  category: { $in: ["Technical", "Business"] },
  seatsLeft: { $gte: 1 }
}).sort({ fee: 1 });

db.events.updateMany(
  { category: "Cultural" },
  { $inc: { fee: 25 } }
);

db.events.updateOne(
  { id: 1 },
  { $addToSet: { tags: "featured" } }
);

db.events.find({ $or: [{ category: "Cultural" }, { id: 1 }] });

db.events.bulkWrite(
  [
    {
      insertOne: {
        document: {
          id: 8,
          name: "Robotics Expo",
          club: "Robotics Club",
          category: "Technical",
          fee: 150,
          seatsLeft: 20
        }
      }
    },
    {
      updateOne: {
        filter: { id: 4 },
        update: { $inc: { seatsLeft: -5 } }
      }
    },
    {
      updateOne: {
        filter: { id: 12 },
        update: { $set: { fee: 120 } },
        upsert: true
      }
    },
    {
      deleteMany: {
        filter: { seatsLeft: 0 }
      }
    }
  ],
  { ordered: true }
);

db.events.find().sort({ id: 1 });
