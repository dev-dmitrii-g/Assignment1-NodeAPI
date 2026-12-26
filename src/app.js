const express = require("express");

const app = express();
const coursesRouter = require("./routes/courses.routes");

app.get("/", (req, res) => {
    res.json({ reply: "Hello" });
});

app.use("/api/courses", coursesRouter);

app.listen(process.env.PORT || 3000);
