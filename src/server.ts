import express from "express";
import bodyParser from "body-parser";
import { enqueue, getDLQ } from "./queue";
import { processTasks } from "./worker";

const app = express();
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("The Backend Assignment API is operational! Utilise POST /tasks or GET /dlq");
});

app.post("/tasks", (req, res) => {
  const { taskId, payload } = req.body;
  if (!taskId || !payload) {
    return res.status(400).json({ error: "taskId and payload required" });
  }

  enqueue({ taskId, payload, attempts: 0 });
  processTasks();

  res.json({ message: "Task accepted", taskId });
});

app.get("/dlq", (req, res) => {
  res.json(getDLQ());
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
