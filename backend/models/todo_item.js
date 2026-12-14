class ToDoItem {
  constructor({ title, priority = "medeim", status = "pending" }) {
    this.title = title;
    this.status = status;
    this.priority = priority;
  }
}

module.exports = ToDoItem;
