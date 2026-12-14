const express = require("express");
const db = require("../db/db");
const queries = require("../db/queries");

const router = express.Router();

//GET all task
router.route("/").get((req, res) => {
  db.query(queries.getAll, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    console.log("--- getAll SQL return ");
    console.log(result);
    res.json(result);
  });
});

module.exports = router;
