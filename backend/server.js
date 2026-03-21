// Nessart simple comments: clean file header
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const recommendRoutes = require('./routes/recommend');
const adminRoutes = require('./routes/admin');
const likeRoutes = require("./routes/likes");
const authRoutes = require("./routes/auth");

const app = express();
const path = require("path");


const FRONTEND_ROOT = process.env.CORS_ORIGIN || "http://localhost:3000";
app.use(
  cors({
    origin: FRONTEND_ROOT,
    credentials: true,
  })
);

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) =>
  res.json({ ok: true, msg: "Weathered Palette API Running ✅" })
);

app.use("/api/auth", authRoutes);       // Register + Login
app.use("/api/likes", likeRoutes);      // Likes
app.use("/api/recommend", recommendRoutes);
app.use("/api/admin", adminRoutes);     // Admin item operations

app.use(express.static(path.join(__dirname, "../frontend/build")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/build/index.html"));
});

const primaryUri = process.env.MONGO_URI;
const fallbackUri = "mongodb://127.0.0.1:27017/weathered_palette";

const connectToDatabase = async () => {
  const uri = primaryUri || fallbackUri;
  try {
    await mongoose.connect(uri);
    console.log("✅ MongoDB connected:", uri);
  } catch (err) {
    console.error(`❌ Mongo connection error on ${uri}:`, err);

    if (uri !== fallbackUri) {
      console.warn(`⚠️ Attempting fallback local MongoDB URI: ${fallbackUri}`);
      try {
        await mongoose.connect(fallbackUri);
        console.log("✅ MongoDB connected (fallback local)");
        return;
      } catch (fallbackErr) {
        console.error("❌ Fallback local Mongo connection error:", fallbackErr);
      }
    }

    process.exit(1);
  }
};

connectToDatabase();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);
