// server.js
const express = require("express");
const app = express();
const PORT = 5000;

// Middleware untuk parsing JSON
app.use(express.json());

// Route utama
app.get("/", (req, res) => {
  res.send("✅ Backend Portal Akademik berjalan dengan baik!");
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});
