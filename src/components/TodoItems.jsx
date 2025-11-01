import ItemTodo from "./ItemTodo";

const TodoItems = ({ todoItems, onDelete }) => {
  return (
    <div>
      {todoItems.map((item) => (
        <ItemTodo
          key={item.name}
          todoDate={item.dueDate}
          todoName={item.name}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
export default TodoItems;
