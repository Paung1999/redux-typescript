import {useAppDispatch, useAppSelector} from "@/lib/hooks";
import {selectTodo, addTodo, deleteTodo, updateTodo, todoToggle} from "@/lib/features/todo/todoSlice";
import {Todo} from "@/app/components/TodoWithReducer";
import TodoEntry from "@/app/components/TodoEntry";
import TodoItem from "@/app/components/TodoItem";

let _id:number = 4;
function getNextId(){
    return _id++;
}

export default function TodoList()
{
    const dispatch = useAppDispatch();
    const todos =  useAppSelector(selectTodo);

    const addTodoHandler = (title:string) => {
        console.log('Add todo ',title);
        const newTodo = {
            _id: getNextId(),
            title: title,
            completed: false,
        }
        dispatch(addTodo(newTodo));

    }
    const onDeleteHandler = (todo:Todo) => {
        console.log('Deleted todo ', todo);
        dispatch(deleteTodo(todo));

    }
    const onUpdateHandler = (todo:Todo) => {
        console.log('Updated todo ', todo);
        dispatch(updateTodo(todo));

    }
    const onCompleteHandler = (todo:Todo) => {
        dispatch(todoToggle(todo));
    }
    return (
        <div>
            <TodoEntry onAddTodo={addTodoHandler} />
            {todos.map(td => <TodoItem
                    key={td._id}
                    todo={td}
                    onDeleteTodo={onDeleteHandler}
                    onUpdateTodo={onUpdateHandler}
                    onCompleteTodo={onCompleteHandler}
                />
            )}
        </div>
        )

}
