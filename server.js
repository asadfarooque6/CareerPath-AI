require("dotenv").config();
const path = require("path");
const express = require("express");
const cors = require("cors");

require("./config/firebase");
const recommendationRoutes = require("./routes/recommendationRoutes");
const progressRoutes = require("./routes/progressRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "frontend")));

app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, message: "Server is running." });
});

app.get("/api/firebase-config", (req, res) => {
  const config = {
    apiKey: process.env.FIREBASE_WEB_API_KEY,
    authDomain: process.env.FIREBASE_WEB_AUTH_DOMAIN,
    projectId: process.env.FIREBASE_WEB_PROJECT_ID,
    appId: process.env.FIREBASE_WEB_APP_ID,
    messagingSenderId: process.env.FIREBASE_WEB_MESSAGING_SENDER_ID,
    storageBucket: process.env.FIREBASE_WEB_STORAGE_BUCKET,
    measurementId: process.env.FIREBASE_WEB_MEASUREMENT_ID
  };

  const requiredKeys = ["apiKey", "authDomain", "projectId", "appId"];
  const missing = requiredKeys.filter((key) => !config[key]);

  if (missing.length > 0) {
    return res.status(500).json({
      success: false,
      message: `Firebase web config missing required keys: ${missing.join(", ")}`
    });
  }

  return res.status(200).json({
    success: true,
    data: config
  });
});

app.use("/api", recommendationRoutes);
app.use("/api", progressRoutes);

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "frontend", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
