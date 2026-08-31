import {useAppSelector} from "@/lib/hooks";
import {selectTodCount} from "@/lib/features/todo/todoSlice";

export default  function TodoCount()
{
    const todoCount = useAppSelector(selectTodCount)
    return (
        <div>
            <h4 >
                No of todo {todoCount}
            </h4>
        </div>
    )
}