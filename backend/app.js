const express = require("express");
const taskListRoutes = require("./routes/task_list_routes");
const taskRoutes = require("./routes/task_routes");

const app = express();
const cors = require("cors");

const PORT = process.env.PORT || 8080;

app.use(cors({ origin: "http://localhost:${PORT}" }));
app.use(express.json());

//Route's
app.use("/api/v1/tasks", taskListRoutes);
app.use("/api/v1/task", taskRoutes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
