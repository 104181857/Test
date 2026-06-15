import TodoNew from "./components/todo/TodoNew";
import TodoData from "./components/todo/TodoData";
import reactLogo from "./assets/react.svg";
import "./components/todo/todo.css";

const App = () => {
  const hoidanit = "Luong Duc";
  const age = "21";
  const data = { address: "hanoi", country: "VietNam" };

  const addNewTodo = (name) => {
    alert("call me ${name}");
  };

  addNewTodo(name);

  return (
    <div className="todo-container">
      <div className="todo-title">Todo list</div>
      <TodoNew
        addNewTodo={addNewTodo}
      />

      <TodoData
        name={hoidanit}
        age={age}
        data={data}
        addNewTodo={addNewTodo}
      />

      <div className="todo-image">
        <img src={reactLogo}></img>
      </div>
    </div>
  );
};

export default App;
