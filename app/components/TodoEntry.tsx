import {useState,KeyboardEvent} from 'react';

interface TodoEntryProps {
    onAddTodo: (title:string)=> void;
}

export default  function    TodoEntry({onAddTodo}: TodoEntryProps)
{
    const [todoText, setTodoText] = useState('');
    const handleKeyDown = (e:KeyboardEvent<HTMLElement>) => {
        if(e.key === 'Enter'){
            onAddTodo(todoText);
            setTodoText('');
        }
    }
    return (
        <div>
            <label>Enter Todo</label>
            <input type={'text'} value={todoText}
                    onChange={(e)=>setTodoText(e.target.value)}
                    onKeyDown={handleKeyDown}
            />
        </div>
    )
}