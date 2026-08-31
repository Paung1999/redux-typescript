'use client'
import TodoEntry from "@/app/components/TodoEntry";
import TodoItem from "@/app/components/TodoItem";
import todoReducer from "@/app/utilities/TodoReducer";
import {useReducer} from "react";

export interface Todo{
    _id?: number | string ;
    title: string;
    completed: boolean;
}
interface TodoListProps {
    todos: Todo[],
    onDeleteTodo: (todo: Todo) => void,
    onUpdateTodo: (todo:Todo) => void,
    onCompleteTodo:(todo:Todo) => void,
}

function TodoList({todos,onDeleteTodo, onUpdateTodo, onCompleteTodo}: TodoListProps)
{
    return (

           <div>
               {
                   todos.map((td) => <TodoItem key={td._id}
                                        todo={td}
                                        onDeleteTodo={onDeleteTodo}
                                        onUpdateTodo={onUpdateTodo}
                                          onCompleteTodo={onCompleteTodo}
                                        />)
               }
           </div>

    )
}

const initialTodos: Todo[] = [
    {
        _id: 1,
        title: 'Task 1',
        completed: false,
    },
    {
        _id:2,
        title: 'Task 2',
        completed: true,
    },
    {
        _id:3,
        title: 'Task 3',
        completed: false,
    }
]
const initState = {
    todos: initialTodos,
}
let _id = 4;
function getNextId(){
    return _id++;
}

export default function TodoWithReducer()
{
    const [state,dispatch] = useReducer(todoReducer, initState);
    const addTodoHandler = (title:string) => {
        console.log('Add todo ',title);
        dispatch({
            type: 'ADD_TODO',
            payload:{
                _id: getNextId(),
                title,
                completed:true,
            }
        });
    }
    const onDeleteHandler = (todo:Todo) => {
        console.log('Deleted todo ', todo);
        dispatch({
            type: 'DELETE_TODO',
            payload:todo
        });
    }
    const onUpdateHandler = (todo:Todo) => {
        console.log('Updated todo ', todo);
        dispatch({
            type: 'UPDATE_TODO',
            payload:todo
        });
    }
    const onCompleteHandler = (todo:Todo)=>{
        console.log('Complete todo')
    }

    return (
       <div>
           <TodoEntry onAddTodo={addTodoHandler}/>
           <TodoList todos={state.todos} onDeleteTodo={onDeleteHandler} onUpdateTodo={onUpdateHandler} onCompleteTodo={onCompleteHandler}/>
       </div>
    )
}