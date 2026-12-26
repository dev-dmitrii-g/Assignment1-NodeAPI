const express = require("express");
const requestId = require("./middleware/requestId");
const logger = require("./middleware/logger");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");
const courseRoutes = require("./routes/course.routes");
const { getApiInfo } = require("./controllers/course.controller");

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json());
app.route("/")
    .get(getApiInfo)
    .all((req, res) => {
        res.set("Allow", "GET")
            .status(405)
            .json({
                error: {
                    status: 405,
                    message: `Method ${req.method} not allowed`,
                },
            });
    });

app.use("/api/courses", courseRoutes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
