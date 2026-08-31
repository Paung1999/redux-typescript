import {Todo} from '../components/TodoWithReducer'
type TodoAction = {
    type: 'ADD_TODO'| 'UPDATE_TODO'|'DELETE_TODO',
    payload: Todo
}
interface TodoState {
    todos: Todo[]
}

export default function todoReducer(state: TodoState, action: TodoAction):TodoState
{
    switch(action.type){
        case 'ADD_TODO':
            return {
                ...state,
                todos: [...state.todos, action.payload]
            };
        case 'UPDATE_TODO':
            return {
                ...state,
                todos: state.todos.map(td => td._id === action.payload._id? action.payload : td)
            }
        case 'DELETE_TODO':
            return {
                ...state,
                todos: state.todos.filter(td => td._id !== action.payload._id)
            }
    }
}
