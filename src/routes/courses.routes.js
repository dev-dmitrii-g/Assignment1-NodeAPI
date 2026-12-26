const express = require("express");
const router = express.Router();
const { readAll } = require("../models/json");

router.get("", async (req, res) => {
    const courses = await readAll();
    const levelFilter = req.query.level;

    const filtered = levelFilter
        ? courses.filter(
              (c) =>
                  String(c.level).toLowerCase() === levelFilter.toLowerCase(),
          )
        : courses;
    res.json({ count: filtered.length, data: filtered });
});

module.exports = router;
