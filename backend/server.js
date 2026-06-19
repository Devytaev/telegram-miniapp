const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// тестовый маршрут
app.get("/", (req, res) => {
  res.send("Backend работает 🚀");
});

// получаем пользователя из Mini App
app.post("/user", (req, res) => {
  const user = req.body;

  console.log("Пользователь пришёл:", user);

  res.json({
    status: "ok",
    message: "User received",
    user: user
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});