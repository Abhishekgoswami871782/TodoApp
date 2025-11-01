import { useState } from "react";
import "./App.css";
import AddTodo from "./components/AddTodo";
import AppName from "./components/AppName";
import ItemTodo from "./components/ItemTodo";
import TodoItems from "./components/TodoItems";
import WelcomeMessage from "./components/WelcomeMessage";

function App() {
  const todoItemss = [
    // {
    //   name: "Buy Milk",
    //   dueDate: "08/10/2025",
    // },
    // {
    //   name: "Go to Collage",
    //   dueDate: "10/10/2025",
    // },
  ];
  const [todoItems, setTodoItmes] = useState(todoItemss);

  const handleNewItem = (itemName, itemDuDate) => {
    const newTodoItem = [...todoItems, { name: itemName, dueDate: itemDuDate }];
    setTodoItmes(newTodoItem);
  };
  const handleDeleteItem = (todoItemName) => {
    const newTodoItmes = todoItems.filter((item) => item.name !== todoItemName);
    setTodoItmes(newTodoItmes);
  };

  return (
    <div className="Todo-Container">
      <AppName />
      <AddTodo onNewItem={handleNewItem} />
      <WelcomeMessage todoItems={todoItems}></WelcomeMessage>
      <TodoItems todoItems={todoItems} onDelete={handleDeleteItem}></TodoItems>
    </div>
  );
}

export default App;
