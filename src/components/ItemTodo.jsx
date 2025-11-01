import styles from "./ItemTodo.module.css";

const ItemTodo = ({ todoName, todoDate, onDelete }) => {
  return (
    <>
      <div className={styles["item-container"]}>
        <div>{todoName}</div>
        <div>{todoDate}</div>
        <div
          className={styles["item-delete"]}
          onClick={() => onDelete(todoName)}
        >
          <button>Delete</button>
        </div>
      </div>
    </>
  );
};

export default ItemTodo;
