import {useDispatch} from "react-redux";
import {useAppDispatch, useAppSelector} from "@/lib/hooks";
import {deleteUser, loadAllUsers, selectUsers, selectUsersCount, User} from "@/lib/features/user/userSlice";

export default function UserList()
{
    const dispatch = useAppDispatch();
    const users = useAppSelector(selectUsers);
    const usersCount = useAppSelector(selectUsersCount);

    const onClickHandler = () => {
        dispatch(loadAllUsers());
    }
    const onDeleteUserHandler = (user:User)=>{
        dispatch(deleteUser(user));
    }
    return (
        <div>
            <h3>User Lists</h3>
            <span>{usersCount}</span>
            <button type={"button"} onClick={onClickHandler}>Load</button>
            {
                users.map((user) => <div>
                    {user.name}
                    <button type={"button"} onClick={()=>onDeleteUserHandler(user)}>Delete</button>
                </div>)
            }
        </div>
    )
}