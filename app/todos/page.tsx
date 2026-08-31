'use client';
import TodoList from "@/app/components/todo/TodoList";
import TodoRTKQuery from "@/app/components/todo/TodoRTKQuery";

export default  function TodoPage(){
    return(
        <div>
            <h3>Todo with RTK Query</h3>
            <TodoRTKQuery />
        </div>

    );
}