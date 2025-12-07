const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const app = express();
app.use(express.json());
const cors = require("cors");
app.use(cors());
dotenv.config();
const PORT = 1000;

const userRouter = require("./routes/userRoutes");
const jobRouter = require("./routes/jobRouter");
const applicationRouter = require("./routes/applicationRouter");
app.use("/api/applications", applicationRouter);
app.use("/api/user", userRouter);
app.use("/api/job", jobRouter);
mongoose
  .connect("mongodb://localhost:27017/JOB")
  .then(() => {
    console.log("database connected");
    app.listen(PORT, () => {
      console.log("Server is running", PORT);
    });
  })
  .catch((e) => console.log("Error", e));
