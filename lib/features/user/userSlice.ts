import {createSlice, PayloadAction} from "@reduxjs/toolkit";
import {createAppSlice} from "@/lib/createAppSlice";

export interface User {
    id: number;
    name: string;
}
export interface UserState {
    users: User[],
    status: 'loading' | 'idle' | 'failed'
}

export const initialState: UserState = {
    users: [],
    status: 'idle',
}

export const userSlice = createAppSlice({
    name: 'user',
    initialState,
    reducers: (create) => ({
        deleteUser: create.reducer(
            (state, action:PayloadAction<User>) => {
                state.users = state.users.filter(user => user.id !== action.payload.id)
            }
        ),
        loadAllUsers: create.asyncThunk(
            async()=>{
                const response = await fetch('https://jsonplaceholder.typicode.com/users');
                const json = await response.json()
                return json;
            },
            {
                pending: (state) => {
                    state.status = 'loading'
                },
                fulfilled: (state, action:PayloadAction<User[]>) => {
                    state.status = 'idle';
                    state.users = action.payload
                },
                rejected: (state) => {
                    state.status = 'failed'
                }
            }
        )
    }),
    selectors: {
        selectUsers: (state) => state.users,
        selectUsersCount: (state) => state.users.length,
    }

});

export const {deleteUser, loadAllUsers} = userSlice.actions;
export const {selectUsers, selectUsersCount} = userSlice.selectors;