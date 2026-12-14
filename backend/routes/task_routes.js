const express = require("express");
const db = require("../db/db");
const queries = require("../db/queries");

const router = express.Router();

//Create task
router.route("/").post((req, res) => {
  const { title, priority = "medium", status = "pending" } = req.body;
  db.query(queries.insertItem, [title, priority, status], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    db.query(queries.getItem, [result.insertId], (rowErr, rowResult) => {
      if (rowErr) return res.status(500).json({ error: rowErr.message });
      return res.status(201).json(rowResult[0]);
    });
  });
});

router
  .route("/:id")
  .get((req, res) => {
    db.query(queries.getItem, [req.params.id], (rowErr, rowResult) => {
      if (rowErr) return res.status(500).json({ error: rowErr.message });
      return res.json(rowResult[0]);
    });
  })
  .patch((req, res) => {
    const { id } = req.params;
    const { title, priority, status } = req.body;
    db.query(
      queries.updateItem,
      [title, priority, status, id],
      (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        if (result.affectedRows === 0)
          return res.status(404).json({ error: err.message });

        db.query(queries.getItem, [id], (rowErr, rowResult) => {
          if (rowErr) return res.status(500).json({ error: rowErr.message });
          return res.status(201).json(rowResult[0]);
        });
      },
    );
  })
  .delete((req, res) => {
    const { id } = req.params;
    db.query(queries.deleteItem, [id], (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0)
        return res.status(404).json({ error: err.message });
      return res.status(204).send();
    });
  });

module.exports = router;
