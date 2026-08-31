
import {
    useDeleteTodoMutation,
    useGetAllTodosQuery,
    useSaveTodoMutation,
    useUpdateTodoMutation
} from "@/lib/features/todo/todoApiSlice";
import TodoItem from "@/app/components/TodoItem";
import {Todo} from "@/app/components/TodoWithReducer";
import TodoEntry from "@/app/components/TodoEntry";


export  default function TodoRTKQuery() {
    const {data:todos, isError, isLoading, isSuccess} = useGetAllTodosQuery(undefined);
    const [saveTodo, saveTodoResult ] = useSaveTodoMutation();
    const [updateTodo, updateTodoResult] = useUpdateTodoMutation();
    const [deleteTodo, result] = useDeleteTodoMutation();
    
    const addTodoHandler = (title:string) => {
        console.log('Add todo ',title);
        const newTodo:Todo = {
            title,
            completed:false
        }
        saveTodo(newTodo);

    }
    const onDeleteHandler = (todo:Todo) => {
        console.log('Deleted todo ', todo);
        deleteTodo(todo);

    }
    const onUpdateHandler = (todo:Todo) => {
        console.log('Updated todo ', todo);
        updateTodo(todo)
            .then((data) => {
                console.log('Successfully updated', data);
            })

    }
    const onCompleteHandler = (todo:Todo) => {
       console.log('On Complete Handler');
       updateTodo({...todo, completed: !todo.completed});
    }

    if(isError){
        return <div>There was an error</div>;
    }
    if(isLoading){
        return <div>Loading...</div>;
    }

    if(isSuccess){
        return (
            <div>
                <TodoEntry onAddTodo={addTodoHandler} />
                {todos.data.map(td => <TodoItem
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
}