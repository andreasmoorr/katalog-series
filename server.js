// ========== IMPORT ==========
const express = require("express");
const path = require("path");

// ========== KONFIGURASI ==========
const app = express();
const PORT = 3000;
const JIKAN_URL = "https://api.jikan.moe/v4";

// ========== STATIC FILES ==========
app.use(express.static(path.join(__dirname, "public")));


// ========== JALANKAN SERVER ==========
app.listen(PORT, () => {
  console.log(`Server jalan di http://localhost:${PORT}`);
});