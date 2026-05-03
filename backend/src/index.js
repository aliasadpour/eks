

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let tasks = [];

app.get("/health", (req, res) => {
	  res.json({ status: "ok" });
});

app.get("/tasks", (req, res) => {
	  res.json(tasks);
});

app.post("/tasks", (req, res) => {
	  const task = {
		      id: Date.now(),
		      ...req.body
		    };

	  tasks.push(task);
	  res.status(201).json(task);
});

app.listen(PORT, () => {
	  console.log(`Server running on port ${PORT}`);
});
