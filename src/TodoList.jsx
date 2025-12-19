import { useState } from "react";

function TodoList() {
  const [list, setList] = useState([
    { id: 1, name: "HP" },
    { id: 2, name: "Dell" },
  ]);

  function removeList(id) {
    const newList = list.filter((item) => item.id !== id);
    setList(newList);
  }

  return (
    <div>
      <ul>
        {list.map((todo) => (
          <li key={todo.id}>
            {todo.name}
            <span
              onClick={() => removeList(todo.id)}
              style={{ marginLeft: "10px", color: "red", cursor: "pointer" }}
            >
              x
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
