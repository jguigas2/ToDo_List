
const Todo = ({ todo, removeTodo, completeTodo }) => {
  return (
    <div className="todo" style={{textDecoration: todo.isComplete ? "line-through" : ""}}>
        <div className="content">
          <p>{todo.text}</p>
          <p className='category'>({todo.category})</p>
        </div>
        <div>
          <button onClick={() => completeTodo(todo.id)}>  
            Completar
            </button>
          <button className='remove' onClick={() => removeTodo(todo.id)}> 
            X
            </button>
        </div>
      </div>
  )
}

export default Todo