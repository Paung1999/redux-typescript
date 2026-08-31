import {Todo} from '@/app/components/TodoWithReducer';
import {createSlice, PayloadAction} from "@reduxjs/toolkit";
import {createAppSlice} from "@/lib/createAppSlice";


export interface TodoState {
    todos: Todo[]
}

const initialState: TodoState = {
    todos: []
}

export const todoSlice = createAppSlice({
    name: 'todo',
    initialState,
    reducers:(create) => ({
        addTodo: create.reducer(
            (state, action:PayloadAction<Todo>) => {
                state.todos.push(action.payload)
            },
        ),
        deleteTodo: create.reducer(
            (state, action:PayloadAction<Todo>) => {
                state.todos = state.todos.filter(td=> td._id !== action.payload._id)
            }
        ),
        updateTodo: create.reducer(
            (state, action:PayloadAction<Todo>) => {
                state.todos = state.todos.map(td=> td._id == action.payload._id?action.payload:td)
            }
        ),
        todoToggle: create.reducer(
            (state, action:PayloadAction<Todo>)=> {
                const todo = state.todos.find(td=> td._id === action.payload._id)
                if(todo) todo.completed = !todo.completed
            }
        )
    }),
    selectors:{
        selectTodo:(state) => state.todos ,
        selectTodCount: (state) => state.todos.length
    },
});

export const {addTodo, updateTodo, deleteTodo, todoToggle} = todoSlice.actions;
export const {selectTodo, selectTodCount} = todoSlice.selectors;