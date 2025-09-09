const express = require("express");
const app = express();
const PORT = 3001;

app.get("/users", (req, res) => {
  res.json([
    { id: 1, name: "Anup" },
    { id: 2, name: "Rahul" }
  ]);
});

app.listen(PORT, () => {
  console.log(`User Service running on port ${PORT}`);
});
