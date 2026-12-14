const queries = {
  getAll: "SELECT * FROM todo_list",
  getItem: "SELECT * FROM todo_list WHERE id = ?",
  deleteItem: "DELETE FROM todo_list WHERE id = ?",
  updateItem: `UPDATE todo_list
                SET title = COALESCE (?, title),
                    priority = COALESCE (?, priority),
                    status = COALESCE (?, status)
                WHERE id = ?`,
  insertItem:
    "INSERT INTO todo_list (title, priority, status) VALUES (?, ?, ?)",
};

module.exports = queries;
