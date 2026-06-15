import "./todo.css";

const TodoNew = (props) => {
  console.log(">>>>check point: ", props);
  const { addNewTodo } = props;


  const handleClick = () => {
    alert("click me")
  }

  const handleOnChange = (event) => {
    console.log(">>>> handle on change", event.target.value)
  }

  return (
    <div className="todo-new">
      <input type="text"
        onChange={(event) => { handleOnChange(event.target.value) }}
      />
      <button
        onClick={handleClick}
      >Add</button>
    </div>
  );
};

export default TodoNew;
