import "./todo.css";

const TodoData = (props) => {
  const { name, age, data } = props;

  console.log("check props: ", props);
  return (
    <div className="todo-data">
      <div>My name is {name} </div>
      <div>Learning React {age} </div>
      <div>Watchig Youtube </div>
    </div>
  );
};

export default TodoData;
