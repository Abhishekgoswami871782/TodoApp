import { useState } from "react";
import styles from "./AddTodo.module.css";

const AddTodo = ({ onNewItem }) => {
  const [todoName, setTodoName] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleNameChange = (event) => {
    setTodoName(event.target.value);
  };
  const handleDateChange = (event) => {
    setDueDate(event.target.value);
  };

  const handleAddButton = (evnet) => {
    evnet.preventDefault();
    onNewItem(todoName, dueDate);
    setTodoName("");
    setDueDate("");zs
  };

  return (
    <form
      action=""
      onSubmit={handleAddButton}
      className={styles["addtodo-container"]}
    >
      <div className={styles["addtodo-input"]}>
        <input
          type="text"
          value={todoName}
          placeholder="Enter Todo Here"
          onChange={handleNameChange}
        />
      </div>
      <div className={styles["addtodo-input"]}>
        <input type="date" value={dueDate} onChange={handleDateChange} />
      </div>
      <div className={styles["addtodo-button"]}>
        <button type="submit">Add</button>
      </div>
    </form>
  );
};
export default AddTodo;
