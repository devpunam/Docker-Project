const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("🚀 Hello from Node.js inside Docker! How are YOUU??");
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port: ${PORT}`);
});
