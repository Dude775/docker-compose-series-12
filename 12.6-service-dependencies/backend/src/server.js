const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const port = process.env.PORT || 3000;

const mongoHost = process.env.MONGODB_HOST || "db";
const dbName = process.env.KEY_VALUE_DB || "key_value_db";
const dbUser = process.env.KEY_VALUE_USER || "key_value_user";
const dbPassword = process.env.KEY_VALUE_PASSWORD || "key_value_password";

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    service: "compose-series-12-backend",
    status: "ok",
    mongoHost,
    dbName
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "healthy" });
});

app.get("/db-check", async (req, res) => {
  const uri = `mongodb://${dbUser}:${dbPassword}@${mongoHost}:27017/${dbName}`;
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db(dbName);
    await db.collection("checks").insertOne({ createdAt: new Date() });
    const count = await db.collection("checks").countDocuments();

    res.json({
      connected: true,
      count
    });
  } catch (err) {
    res.status(500).json({
      connected: false,
      error: err.message
    });
  } finally {
    await client.close().catch(() => {});
  }
});

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
