import {useState, KeyboardEvent, MouseEvent} from "react";
import { Todo } from './TodoWithReducer'

 interface TodoItemProps{
    todo: Todo,
    onDeleteTodo: (todo:Todo) => void,
    onUpdateTodo: (todo:Todo) => void,
     onCompleteTodo: (todo:Todo) => void,
}

export default function TodoItem({todo, onDeleteTodo, onUpdateTodo, onCompleteTodo}: TodoItemProps){
    const [editing,setEditing] = useState(false);
    const [todoText, setTodoText] = useState(todo.title);
    const onDoubleClick = (e:MouseEvent<HTMLElement>) => {
        console.log('Edit mode on ');
        setEditing(true);
    }
    const onEdit = (e:KeyboardEvent<HTMLElement>) => {
        if(e.key === 'Enter') {
            onUpdateTodo({
                _id: todo._id,
                title: todoText,
                completed: todo.completed,
            });
            setEditing(false);
        }
    }
    return(
        <div>
            <input type="checkbox" checked={todo.completed} onChange={()=>onCompleteTodo(todo)} />
            {
                !editing && <span onDoubleClick={onDoubleClick} style={{textDecoration: todo.completed?"line-through":"none"}}>
                {todo.title}
                </span>
            }
            {
                editing && <input type="text" value={todoText} onChange={(e) => setTodoText(e.target.value)}
                                  onKeyDown={onEdit}
                />
            }
            &nbsp;
            <button type={'button'} onClick={()=>onDeleteTodo(todo)}>
                Delete
            </button>
        </div>
    )
}