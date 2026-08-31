import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {BASE_URL} from "@/util/baseUrl";
import {ApiResponse} from "@/util/ApiResponse";
import {Todo} from "@/app/components/TodoWithReducer";

export const todoApiSlice = createApi({
    baseQuery: fetchBaseQuery({baseUrl: BASE_URL}),
    reducerPath: 'todoApi',
    tagTypes: ['Todos'],
    endpoints: (build) => ({
        getAllTodos: build.query<ApiResponse<Todo[]>, undefined>({
            query: () => `/api/todos`,
            providesTags: (result, error, id) => [{ type: 'Todos', id }]
        }),

        saveTodo: build.mutation<ApiResponse<Todo>,Todo>({
            query:(todo:Todo) => ({
                url: `api/todos`,
                method: 'POST',
                body: todo
            }),
            async onQueryStarted(todo, {dispatch,queryFulfilled}){
                try{
                    const {data:savedTodo} = await  queryFulfilled;
                    const saveTodoResult = dispatch(
                        todoApiSlice.util.updateQueryData('getAllTodos',undefined,(draft)=>{
                            draft.data.push(savedTodo.data)
                            return draft
                        })

                    )
                }
                catch{

                }
            }
        }),


        deleteTodo: build.mutation<ApiResponse<Todo>,Todo>({
            query: (todo:Todo) => ({
                url: `/api/todos/${todo._id}`,
                method: 'DELETE'
            }),
            // invalidatesTags:['Todos']

            //optimistic update
            async onQueryStarted(todo,{dispatch, queryFulfilled}){
                const deleteResult = dispatch(
                    todoApiSlice.util.updateQueryData('getAllTodos',undefined, (draft)=>{
                        // Immer is used under the hood, so you can mutate the draft safely
                        draft.data = draft.data.filter(td=> td._id !== todo._id)
                        return draft;
                    })
                )
                try{
                    await queryFulfilled
                }
                catch {
                    deleteResult.undo()
                }
            }
        }),

        updateTodo: build.mutation<ApiResponse<Todo>,Todo>({
            query: (todo:Todo) => ({
                url: `/api/todos/${todo._id}`,
                method: 'PUT',
                body: todo
            }),
            // invalidatesTags:['Todos']

            //optimistic update
            async onQueryStarted(todo,{dispatch, queryFulfilled}){
                const updateResult = dispatch(
                    todoApiSlice.util.updateQueryData('getAllTodos',undefined, (draft)=>{
                        // Immer is used under the hood, so you can mutate the draft safely
                        draft.data = draft.data.map(td=> td._id == todo._id ? todo : td)
                        return draft;
                    })
                )
                try{
                    await queryFulfilled
                }
                catch {
                    updateResult.undo()
                }
            }
        }),


    })
});

export const {useGetAllTodosQuery, useSaveTodoMutation,useUpdateTodoMutation, useDeleteTodoMutation} = todoApiSlice;